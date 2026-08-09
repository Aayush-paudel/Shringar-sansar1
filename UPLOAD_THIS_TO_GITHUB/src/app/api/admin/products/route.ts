import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET all products for the dashboard
export async function GET() {
  try {
    const products = await prisma.product.findMany({
      include: { category: true },
      orderBy: { createdAt: 'desc' }
    });
    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
}

// POST a new product
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, description, price, stock, categoryName, imageUrl, isFeatured } = body;

    // 1. Find or create the category first
    let category = await prisma.category.findUnique({
      where: { name: categoryName }
    });

    if (!category) {
      category = await prisma.category.create({
        data: { name: categoryName }
      });
    }

    // 2. Create the product
    const product = await prisma.product.create({
      data: {
        name,
        description,
        price: parseFloat(price),
        stock: parseInt(stock),
        categoryId: category.id,
        imageUrl,
        isFeatured: !!isFeatured,
      }
    });

    return NextResponse.json({ success: true, product });
  } catch (error) {
    console.error("Admin Product Error:", error);
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
  }
}
