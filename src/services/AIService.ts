import { streamText } from "ai";
import { openrouter } from "../lib/ai";

export default {
    async generateRecipe(prompt: string) {
        const result = streamText({
            model: openrouter('meta-llama/llama-4-maverick:free'),
            prompt,
            system: 'Eres un bartender con muchos años de experiencia en un elegante restaurante',
            temperature: 1
        })
        return result.textStream
    }
}