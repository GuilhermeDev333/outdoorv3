import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function GET(request: Request) {
  try {
    const pedidos = await prisma.pedido.findMany({
      orderBy: {
        dataCriacao: 'desc', // Usa o novo campo `createdAt` para ordenar
      },
    });
    return NextResponse.json(pedidos);
  } catch (error) {
    console.error("Erro ao buscar pedidos:", error);
    return NextResponse.json({ error: "Falha ao buscar pedidos" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const pedido = await prisma.pedido.create({
      data: {
        cliente: data.cliente,
        cpf: data.cpf,
        descricao: data.descricao,
        valor: data.valor,
        status: data.status,
      },
    });
    // Adiciona o comando para revalidar a rota da página principal e a de pedidos
    revalidatePath('/');
    revalidatePath('/pedidos'); 
    return NextResponse.json(pedido, { status: 201 });
  } catch (error) {
    console.error("Erro ao criar pedido:", error);
    return NextResponse.json({ error: "Falha ao criar pedido" }, { status: 500 });
  }
}
