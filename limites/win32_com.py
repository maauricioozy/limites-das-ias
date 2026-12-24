"""O mínimo de COM para conversar com o WebView2 usando só o ctypes da biblioteca padrão."""

from __future__ import annotations

import ctypes
import struct
import uuid
from ctypes import wintypes
from typing import Any, Callable, Optional

S_OK = 0
E_NOTIMPL = -2147467263
E_POINTER = -2147467261
E_NOINTERFACE = -2147467262


class GUID(ctypes.Structure):
    _fields_ = [
        ("Data1", wintypes.DWORD),
        ("Data2", wintypes.WORD),
        ("Data3", wintypes.WORD),
        ("Data4", ctypes.c_ubyte * 8),
    ]


def guid(text: str) -> GUID:
    raw = uuid.UUID(text).bytes_le
    g = GUID()
    g.Data1, g.Data2, g.Data3 = struct.unpack("<IHH", raw[:8])
    g.Data4[:] = raw[8:]
    return g


IID_IUnknown = guid("00000000-0000-0000-C000-000000000046")


def _method(ptr: int, slot: int, restype: Any, *argtypes: Any) -> Callable[..., Any]:
    vtbl = ctypes.cast(ptr, ctypes.POINTER(ctypes.POINTER(ctypes.c_void_p)))[0]
    return ctypes.WINFUNCTYPE(restype, ctypes.c_void_p, *argtypes)(vtbl[slot])


def call(ptr: int, slot: int, *args: tuple[Any, Any]) -> int:
    """Chama o método da posição `slot` da interface. Cada argumento é um par (tipo, valor)."""
    return _method(ptr, slot, ctypes.c_int32, *(t for t, _ in args))(ptr, *(v for _, v in args))


def query_interface(ptr: Optional[int], iid: GUID) -> Optional[int]:
    if not ptr:
        return None
    out = ctypes.c_void_p()
    hr = _method(ptr, 0, ctypes.c_int32, ctypes.POINTER(GUID), ctypes.POINTER(ctypes.c_void_p))(
        ptr, ctypes.byref(iid), ctypes.byref(out)
    )
    return out.value if hr >= 0 else None


def add_ref(ptr: int) -> None:
    _method(ptr, 1, wintypes.ULONG)(ptr)


def release(ptr: Optional[int]) -> None:
    if ptr:
        _method(ptr, 2, wintypes.ULONG)(ptr)


class ComObject:
    """Objeto COM feito aqui, para o WebView2 chamar. Cada método é um par (assinatura, função).

    Quem cria precisa guardar a referência: o WebView2 conhece só o endereço de memória.
    """

    def __init__(self, iid: GUID, *methods: tuple[Any, Callable[..., int]]) -> None:
        accepted = (bytes(IID_IUnknown), bytes(iid))
        refs = [1]
        qi_type = ctypes.WINFUNCTYPE(ctypes.c_int32, ctypes.c_void_p, ctypes.c_void_p, ctypes.POINTER(ctypes.c_void_p))
        ref_type = ctypes.WINFUNCTYPE(wintypes.ULONG, ctypes.c_void_p)

        def query(this: int, riid: int, out: Any) -> int:
            if not riid or not out:
                return E_POINTER
            if ctypes.string_at(riid, 16) in accepted:
                refs[0] += 1
                out[0] = this
                return S_OK
            out[0] = None
            return E_NOINTERFACE

        def addref(_this: int) -> int:
            refs[0] += 1
            return refs[0]

        def unref(_this: int) -> int:
            refs[0] = max(0, refs[0] - 1)
            return refs[0]

        self._thunks = [qi_type(query), ref_type(addref), ref_type(unref), *(kind(f) for kind, f in methods)]
        table = [ctypes.cast(t, ctypes.c_void_p).value for t in self._thunks]
        self._vtbl = (ctypes.c_void_p * len(table))(*table)
        self._object = ctypes.c_void_p(ctypes.addressof(self._vtbl))
        self.ptr = ctypes.addressof(self._object)
