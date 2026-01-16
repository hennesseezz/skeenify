"use client"

import { ingredientsDatabase, ingredientToSlug } from "@/lib/ingredients-database"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { Search, ArrowLeft } from "lucide-react"

export default function IngredientsIndexPage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")

  const allIngredients = Object.values(ingredientsDatabase)
  
  const filteredIngredients = allIngredients.filter(ingredient =>
    ingredient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ingredient.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ingredient.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // Group by category
  const categories = Array.from(new Set(allIngredients.map(ing => ing.category)))

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 text-white">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button
          onClick={() => router.push("/")}
          variant="ghost"
          className="mb-4 hover:bg-white/10"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Button>

        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Ingredient Encyclopedia
          </h1>
          <p className="text-slate-300 text-lg mb-6">
            Learn about the science behind skincare ingredients
          </p>

          {/* Search */}
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
            <Input
              type="text"
              placeholder="Search ingredients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-white/5 backdrop-blur-lg border-white/10">
            <CardContent className="pt-6 text-center">
              <p className="text-3xl font-bold text-purple-400">{allIngredients.length}</p>
              <p className="text-sm text-slate-400">Total Ingredients</p>
            </CardContent>
          </Card>
          <Card className="bg-white/5 backdrop-blur-lg border-white/10">
            <CardContent className="pt-6 text-center">
              <p className="text-3xl font-bold text-pink-400">{categories.length}</p>
              <p className="text-sm text-slate-400">Categories</p>
            </CardContent>
          </Card>
          <Card className="bg-white/5 backdrop-blur-lg border-white/10">
            <CardContent className="pt-6 text-center">
              <p className="text-3xl font-bold text-blue-400">{filteredIngredients.length}</p>
              <p className="text-sm text-slate-400">Search Results</p>
            </CardContent>
          </Card>
          <Card className="bg-white/5 backdrop-blur-lg border-white/10">
            <CardContent className="pt-6 text-center">
              <p className="text-3xl font-bold text-green-400">100%</p>
              <p className="text-sm text-slate-400">Science-Backed</p>
            </CardContent>
          </Card>
        </div>

        {/* Ingredients Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredIngredients.map((ingredient) => (
            <Link
              key={ingredient.id}
              href={`/ingredients/${ingredient.id}`}
              className="group"
            >
              <Card className="h-full bg-white/5 backdrop-blur-lg border-white/10 hover:border-purple-400/50 transition-all hover:shadow-lg hover:shadow-purple-400/20 hover:scale-105">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <CardTitle className="text-lg group-hover:text-purple-400 transition-colors">
                      {ingredient.name}
                    </CardTitle>
                  </div>
                  <Badge variant="secondary" className="w-fit text-xs">
                    {ingredient.category}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-slate-300 line-clamp-3">
                    {ingredient.description}
                  </CardDescription>
                  
                  {/* Best For Tags */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {ingredient.bestFor.slice(0, 3).map((condition, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs border-purple-400/30 text-purple-300">
                        {condition}
                      </Badge>
                    ))}
                    {ingredient.bestFor.length > 3 && (
                      <Badge variant="outline" className="text-xs border-purple-400/30 text-purple-300">
                        +{ingredient.bestFor.length - 3} more
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* No Results */}
        {filteredIngredients.length === 0 && (
          <div className="text-center py-16">
            <p className="text-slate-400 text-lg">
              No ingredients found matching "{searchQuery}"
            </p>
          </div>
        )}

        {/* Disclaimer */}
        <div className="mt-12 p-6 bg-white/5 backdrop-blur-lg rounded-lg border border-white/10">
          <p className="text-sm text-slate-400 text-center">
            <strong>Educational Resource:</strong> This ingredient encyclopedia is for informational purposes only. 
            Always consult with a dermatologist before starting new skincare ingredients, especially if you have 
            sensitive skin, allergies, or are pregnant/breastfeeding.
          </p>
        </div>
      </div>
    </div>
  )
}
