import { createOpenAI } from "@ai-sdk/openai"
import {
	type FlexibleSchema,
	generateText,
	type LanguageModel,
	type ModelMessage,
	Output,
} from "ai"
import { type } from "arktype"
import { Squirrel } from "varmint"

import { env } from "../../library/env"

const IN_VITEST = `vitest` in globalThis

const CACHE_MODE = IN_VITEST ? `read-write` : `off`
const squirrel = new Squirrel(CACHE_MODE, `__tests__/.varmint`)

type GenerateOptions = {
	messages: ModelMessage[]
	model: LanguageModel
}

const openai = createOpenAI({
	apiKey: env.API_KEY_OPENAI ?? ``,
})
const gpt5point2 = openai(`gpt-5.2`)

export type NutritionFacts = {
	carbs: number
	protein: number
}

function createSquirreledGenerator<T>(
	schema: FlexibleSchema<T>,
	model: LanguageModel,
): ({ messages, model }: GenerateOptions) => Promise<T> {
	const generate = async ({ messages }: GenerateOptions): Promise<T> => {
		const { output } = await generateText({
			model,
			output: Output.object<T>({ schema }),
			messages,
		})
		return output
	}
	const modelName = typeof model === `string` ? model : model.modelId
	const generateSquirreled = squirrel.add(modelName, generate)
	return async (options) => {
		const output = await generateSquirreled
			.for(JSON.stringify(options.messages))
			.get(options)
		return output
	}
}

const nutritionFactsSchema = type({
	carbs: `number`,
	protein: `number`,
})

const generateNutritionFacts = createSquirreledGenerator<NutritionFacts>(
	nutritionFactsSchema,
	gpt5point2,
)

export async function nutritionFactsGenerator(
	prompt: string,
): Promise<NutritionFacts> {
	return generateNutritionFacts({
		model: gpt5point2,
		messages: [{ role: `user`, content: prompt }],
	})
}
