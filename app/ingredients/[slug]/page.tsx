"use client"

import { useParams, useRouter } from "next/navigation"
import { getIngredientFromSlug } from "@/lib/ingredients-database"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, Sparkles, AlertTriangle, Users, Clock, ShieldCheck, ShieldAlert, Beaker, Lightbulb, Home } from "lucide-react"
import { useEffect, useState } from "react"

export default function IngredientPage() {
  const params = useParams()
  const router = useRouter()
  const slug = params.slug as string
  const [hasHistory, setHasHistory] = useState(false)

  useEffect(() => {
    setHasHistory(window.history.length > 1)
  }, [])

  const handleBack = () => {
    if (hasHistory && window.history.length > 1) {
      router.back()
    } else {
      router.push("/")
    }
  }

  const ingredient = getIngredientFromSlug(slug)

  if (!ingredient) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 text-white">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-4">Ingredient Not Found</h1>
            <p className="text-slate-400 mb-8">
              Sorry, we couldn't find information about this ingredient.
            </p>
            <Button onClick={() => router.push("/")} variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 text-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Button
            onClick={handleBack}
            variant="ghost"
            className="mb-4 hover:bg-white/10"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                {ingredient.name}
              </h1>
              <Badge variant="secondary" className="text-sm">
                {ingredient.category}
              </Badge>
              {ingredient.scientificName && (
                <p className="text-sm text-slate-400 mt-2 italic">
                  {ingredient.scientificName}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Main Description */}
        <Card className="mb-6 bg-white/5 backdrop-blur-lg border-white/10">
          <CardContent className="pt-6">
            <p className="text-lg text-slate-200 leading-relaxed">
              {ingredient.description}
            </p>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Benefits */}
          <Card className="bg-white/5 backdrop-blur-lg border-white/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-purple-400" />
                Key Benefits
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {ingredient.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-purple-400 mt-1">•</span>
                    <span className="text-slate-200">{benefit}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Best For */}
          <Card className="bg-white/5 backdrop-blur-lg border-white/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-pink-400" />
                Best For
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {ingredient.bestFor.map((condition, idx) => (
                  <Badge key={idx} variant="outline" className="border-pink-400/50 text-pink-300">
                    {condition}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* How It Works */}
        <Card className="my-6 bg-white/5 backdrop-blur-lg border-white/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Beaker className="h-5 w-5 text-blue-400" />
              How It Works
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-200 leading-relaxed">
              {ingredient.howItWorks}
            </p>
          </CardContent>
        </Card>

        {/* Usage Guidelines */}
        <Card className="mb-6 bg-white/5 backdrop-blur-lg border-white/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-green-400" />
              Usage Guidelines
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold text-slate-200 mb-1">When to Use:</h4>
              <p className="text-slate-300">{ingredient.usage.when}</p>
            </div>
            <div>
              <h4 className="font-semibold text-slate-200 mb-1">Frequency:</h4>
              <p className="text-slate-300">{ingredient.usage.frequency}</p>
            </div>
            <div>
              <h4 className="font-semibold text-slate-200 mb-1">Recommended Concentration:</h4>
              <p className="text-slate-300">{ingredient.concentration}</p>
            </div>
            <div>
              <h4 className="font-semibold text-slate-200 mb-2">Pro Tips:</h4>
              <ul className="space-y-2">
                {ingredient.usage.tips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Lightbulb className="h-4 w-4 text-yellow-400 mt-1 flex-shrink-0" />
                    <span className="text-slate-300">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Pairs Well With */}
          <Card className="bg-white/5 backdrop-blur-lg border-white/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-green-400" />
                Pairs Well With
              </CardTitle>
              <CardDescription className="text-slate-400">
                Safe and effective combinations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {ingredient.pairsWith.map((item, idx) => (
                  <Badge key={idx} variant="outline" className="border-green-400/50 text-green-300">
                    {item}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Avoid Combining With */}
          <Card className="bg-white/5 backdrop-blur-lg border-white/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShieldAlert className="h-5 w-5 text-red-400" />
                Avoid Combining With
              </CardTitle>
              <CardDescription className="text-slate-400">
                May cause irritation or reduce effectiveness
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {ingredient.avoidsConflictWith.map((item, idx) => (
                  <Badge key={idx} variant="outline" className="border-red-400/50 text-red-300">
                    {item}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Warnings & Side Effects */}
        <Card className="mb-6 bg-white/5 backdrop-blur-lg border-amber-400/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-400" />
              Important Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold text-amber-300 mb-2">Possible Side Effects:</h4>
              <ul className="space-y-1">
                {ingredient.sideEffects.map((effect, idx) => (
                  <li key={idx} className="text-slate-300 flex items-start gap-2">
                    <span className="text-amber-400">•</span>
                    {effect}
                  </li>
                ))}
              </ul>
            </div>

            {ingredient.contraindications.length > 0 && (
              <div>
                <h4 className="font-semibold text-amber-300 mb-2">Contraindications:</h4>
                <ul className="space-y-1">
                  {ingredient.contraindications.map((contra, idx) => (
                    <li key={idx} className="text-slate-300 flex items-start gap-2">
                      <span className="text-amber-400">•</span>
                      {contra}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="pt-2 border-t border-white/10">
              <h4 className="font-semibold text-slate-200 mb-1">Pregnancy & Breastfeeding:</h4>
              <p className="text-slate-300">{ingredient.pregnancy}</p>
            </div>
          </CardContent>
        </Card>

        {/* Fun Facts */}
        {ingredient.funFacts && ingredient.funFacts.length > 0 && (
          <Card className="mb-6 bg-white/5 backdrop-blur-lg border-white/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-purple-400" />
                Did You Know?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {ingredient.funFacts.map((fact, idx) => (
                  <li key={idx} className="text-slate-300 flex items-start gap-2">
                    <span className="text-purple-400">✨</span>
                    {fact}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

        {/* Sources */}
        {ingredient.sources && ingredient.sources.length > 0 && (
          <Card className="mb-6 bg-white/5 backdrop-blur-lg border-white/10">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-slate-400">Sources</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {ingredient.sources.map((source, idx) => (
                  <Badge key={idx} variant="secondary">
                    {source}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Disclaimer */}
        <div className="mt-8 p-4 bg-white/5 backdrop-blur-lg rounded-lg border border-white/10">
          <p className="text-sm text-slate-400 text-center">
            <strong>Disclaimer:</strong> This information is for educational purposes only and is not intended as medical advice. 
            Always patch test new products and consult with a dermatologist if you have specific skin concerns or conditions.
          </p>
        </div>
      </div>
    </div>
  )
}
