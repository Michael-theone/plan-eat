import { NextRequest, NextResponse } from "next/server";

const NUTRIENT_IDS = {
  calories: 1008,
  protein: 1003,
  fat: 1004,
  carbs: 1005,
  fiber: 1079,
  sugar: 2000,
  sodium: 1093,
};

interface Nutrient { nutrientId: number; value: number }
interface Food { fdcId: number; description: string; brandOwner?: string; foodNutrients: Nutrient[] }

function getNutrient(foodNutrients: Nutrient[], id: number) {
  const match = foodNutrients?.find((n) => n.nutrientId === id);
  return match ? Math.round(match.value * 10) / 10 : 0;
}

export async function GET(req: NextRequest) {
  const query = req.nextUrl.searchParams.get("q");
  if (!query || query.trim().length < 2) {
    return NextResponse.json({ foods: [] });
  }

  const apiKey = process.env.FDC_API_KEY;

  if (!apiKey) return NextResponse.json({ error: "Food search is unavailable" }, { status: 503 });

  try {
    const url = `https://api.nal.usda.gov/fdc/v1/foods/search?query=${encodeURIComponent(
      query
    )}&pageSize=10&dataType=Foundation,SR%20Legacy,Branded`;

    const res = await fetch(url, { headers: { "X-Api-Key": apiKey } });

    if (!res.ok) {
      console.error("FDC search failed", res.status);
      return NextResponse.json({ error: "Search failed" }, { status: 502 });
    }

    const data = await res.json();

    const foods = (data.foods || []).map((f: Food) => ({
      fdcId: f.fdcId,
      name: f.description,
      brand: f.brandOwner || null,
      servingSize: 100,
      servingUnit: "g",
      calories: getNutrient(f.foodNutrients, NUTRIENT_IDS.calories),
      protein: getNutrient(f.foodNutrients, NUTRIENT_IDS.protein),
      carbs: getNutrient(f.foodNutrients, NUTRIENT_IDS.carbs),
      fat: getNutrient(f.foodNutrients, NUTRIENT_IDS.fat),
      fiber: getNutrient(f.foodNutrients, NUTRIENT_IDS.fiber),
      sugar: getNutrient(f.foodNutrients, NUTRIENT_IDS.sugar),
      sodium: getNutrient(f.foodNutrients, NUTRIENT_IDS.sodium),
    }));

    return NextResponse.json({ foods });
  } catch (err) {
    console.error("FDC search error", err);
    return NextResponse.json({ error: "Search failed" }, { status: 500 });
  }
}