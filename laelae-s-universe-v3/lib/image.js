// Charge une image en passant par fetch : elle reste utilisable par la 3D même dans un cadre isolé.
export async function source(src) { try { const r = await fetch(src); if (!r.ok) throw 0; return URL.createObjectURL(await r.blob()); } catch (e) { return src; } }
