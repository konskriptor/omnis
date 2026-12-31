import { catalog } from '@/lib/date';
import { curatareZilnica } from '@/lib/propuneri';
export async function GET() {
  curatareZilnica();
  const { ghiduri } = await catalog();
  return Response.json({ ok: true, ghiduri: ghiduri.length, gata: ghiduri.filter((g) => g.gata).length });
}
