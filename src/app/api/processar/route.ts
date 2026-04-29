
export async function POST(req: Request) {
  const formData = await req.formData()
  const file = formData.get('file') as File | null

  if (!file) {
    return Response.json({ message: 'Nenhum arquivo enviado.' }, { status: 400 })
  }

  return Response.json({
    message: `Arquivo ${file.name} processado com sucesso.`,
  })
}
