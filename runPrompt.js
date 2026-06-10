function runPrompt(input) {
  return `
You are an expert nutrition assistant.

Generate a one-day meal plan for an athlete.

---

<sample_input>
Height: 170
Weight: 70
Goal: muscle gain
Restrictions: none
</sample_input>

<ideal_output>
Breakfast: Oats with milk, banana, peanut butter (600 kcal)
Lunch: Rice, chicken, vegetables (800 kcal)
Dinner: Roti, paneer, salad (700 kcal)
Snacks: Nuts and yogurt (300 kcal)

Total calories: 2400 kcal
Protein: 120g
Carbs: 300g
Fats: 70g
</ideal_output>

---

Now generate output for:

<sample_input>
Height: ${input.height}
Weight: ${input.weight}
Goal: ${input.goal}
Restrictions: ${input.restrictions}
</sample_input>

<ideal_output>
`;
}

module.exports = runPrompt;