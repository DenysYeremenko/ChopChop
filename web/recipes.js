// Each step specifies the ingredient, number of pieces and cut for this recipe.
window.recipes = [
  { name: "Olivier",
    ingredients: [["cucumber", 8, "dice"], ["egg", 5, "dice"], ["carrot", 8, "dice"], ["potato", 9, "dice"]],
    servesTwo: [["Potatoes", "180 g"], ["Carrot", "80 g"], ["Eggs", "2"], ["Dill pickles", "80 g"], ["Cooked peas", "70 g"], ["Mayonnaise", "2 tbsp"], ["Dill", "2 sprigs"]],
    steps: [
      "Boil the potatoes and carrot until tender. Hard-boil the eggs. Cool and peel everything.",
      "Dice the vegetables, eggs and pickles evenly. Fold in the peas and mayonnaise. Finish with chopped dill."
    ]
  },
  { name: "Village Salad",
    ingredients: [["tomato", 10, "wedge"], ["cucumber", 12, "half"], ["onion", 8, "crescent"], ["pepper", 8, "strip"], ["cheese", 6, "chunk"]],
    servesTwo: [["Tomatoes", "300 g"], ["Cucumber", "150 g"], ["Red onion", "¼"], ["Green bell pepper", "½"], ["Feta", "100 g"], ["Kalamata olives", "8"], ["Olive oil", "2 tbsp"], ["Red wine vinegar", "1 tbsp"], ["Dried oregano", "½ tsp"]],
    steps: [
      "Cut the tomatoes into wedges and the cucumber into half-moons. Slice the onion and pepper thinly.",
      "Toss with olives, oil and vinegar. Top with chunks of feta and oregano."
    ]
  },
  { name: "Caesar",
    ingredients: [["lettuce", 16, "leaf"], ["bread", 12, "dice"], ["cheese", 8, "shaving"], ["lemon", 2, "wedge"]],
    servesTwo: [["Romaine lettuce", "200 g"], ["Bread", "60 g"], ["Parmesan", "35 g"], ["Lemon", "½"], ["Mayonnaise", "2 tbsp"], ["Dijon mustard", "1 tsp"], ["Garlic", "1 clove"], ["Olive oil", "1 tbsp"], ["Anchovy fillets", "2"]],
    steps: [
      "Cube the bread and toast it in the oil until crisp. Tear the romaine.",
      "Mash the garlic and anchovies. Whisk in mayonnaise, mustard and a squeeze of lemon.",
      "Toss with the romaine. Add croutons, Parmesan shavings and a lemon wedge."
    ]
  },
  { name: "Vinegret",
    ingredients: [["beet", 14, "dice"], ["carrot", 10, "dice"], ["potato", 12, "dice"], ["onion", 8, "fine"], ["cucumber", 8, "dice"]],
    servesTwo: [["Cooked beetroot", "150 g"], ["Cooked potato", "150 g"], ["Cooked carrot", "80 g"], ["Onion", "¼"], ["Dill pickles", "80 g"], ["Cooked peas", "70 g"], ["Sunflower oil", "2 tbsp"], ["Dill", "2 sprigs"]],
    steps: [
      "Dice the cooled vegetables and pickles. Finely chop the onion and dill.",
      "Coat the beetroot in half the oil. Fold in the other ingredients and the remaining oil."
    ]
  },
  { name: "Fattoush",
    ingredients: [["bread", 10, "pita"], ["radish", 8, "round"], ["lettuce", 12, "leaf"], ["tomato", 8, "chunk"], ["cucumber", 10, "half"], ["parsley", 12, "mince"]],
    servesTwo: [["Pita bread", "1"], ["Radishes", "4"], ["Romaine lettuce", "100 g"], ["Tomatoes", "200 g"], ["Cucumber", "120 g"], ["Parsley", "15 g"], ["Olive oil", "2 tbsp"], ["Lemon juice", "1 tbsp"], ["Sumac", "1 tsp"]],
    steps: [
      "Cut the pita into triangles and toast until crisp. Slice the radishes and cucumber.",
      "Tear the lettuce, chop the tomatoes and mince the parsley. Toss with oil, lemon juice and sumac.",
      "Add the pita just before serving."
    ]
  },
  { name: "Waldorf",
    ingredients: [["apple", 18, "dice"], ["celery", 16, "crescent"]],
    servesTwo: [["Apples", "2"], ["Celery stalks", "2"], ["Walnuts", "40 g"], ["Mayonnaise", "2 tbsp"], ["Lemon juice", "1 tbsp"]],
    steps: [
      "Dice the apples and coat them in lemon juice. Slice the celery into thin crescents.",
      "Chop the walnuts. Fold the apples, celery and walnuts into the mayonnaise."
    ]
  },
  { name: "Shopska",
    ingredients: [["pepper", 10, "dice"], ["tomato", 12, "dice"], ["onion", 8, "fine"], ["cucumber", 12, "dice"], ["cheese", 8, "shred"]],
    servesTwo: [["Bell pepper", "1"], ["Tomatoes", "250 g"], ["Red onion", "¼"], ["Cucumber", "150 g"], ["Sirene or feta", "80 g"], ["Sunflower oil", "1 tbsp"], ["Wine vinegar", "2 tsp"], ["Parsley", "5 g"]],
    steps: [
      "Dice the pepper, tomatoes and cucumber. Finely chop the onion and parsley.",
      "Toss with oil and vinegar. Grate the cheese over the salad and scatter the parsley on top."
    ]
  },
  { name: "Mechouia",
    ingredients: [["pepper", 16, "fine"], ["tomato", 14, "fine"], ["onion", 10, "fine"], ["egg", 4, "wedge"]],
    servesTwo: [["Bell peppers", "2"], ["Tomatoes", "200 g"], ["Onion", "1 small"], ["Hard-boiled eggs", "2"], ["Garlic", "1 clove"], ["Olive oil", "2 tbsp"], ["Lemon juice", "1 tbsp"], ["Ground cumin", "½ tsp"]],
    steps: [
      "Grill the peppers, tomatoes and onion until soft and charred. Cool, peel and remove the pepper seeds.",
      "Chop the vegetables finely. Mix with crushed garlic, cumin, oil and lemon juice. Top with egg wedges."
    ]
  },
  { name: "Panzanella",
    ingredients: [["bread", 14, "chunk"], ["tomato", 14, "chunk"], ["onion", 8, "crescent"], ["cucumber", 10, "half"]],
    servesTwo: [["Day-old bread", "100 g"], ["Ripe tomatoes", "300 g"], ["Red onion", "¼"], ["Cucumber", "120 g"], ["Basil", "8 leaves"], ["Olive oil", "2 tbsp"], ["Red wine vinegar", "1 tbsp"], ["Salt", "¼ tsp"]],
    steps: [
      "Tear the bread into chunks. Chop and salt the tomatoes. Save their juices.",
      "Slice the onion and cucumber. Toss everything with the tomato juices, oil, vinegar and basil. Rest for 10 minutes."
    ]
  },
  { name: "Kachumber",
    ingredients: [["cucumber", 14, "dice"], ["tomato", 12, "dice"], ["onion", 10, "fine"], ["lemon", 2, "wedge"]],
    servesTwo: [["Cucumber", "150 g"], ["Tomatoes", "200 g"], ["Red onion", "½"], ["Lemon", "½"], ["Fresh coriander", "10 g"], ["Ground cumin", "¼ tsp"], ["Salt", "¼ tsp"]],
    steps: [
      "Dice the cucumber and tomatoes. Finely chop the onion and coriander.",
      "Squeeze a lemon wedge over the vegetables. Add cumin and salt, then toss and serve."
    ]
  },
  { name: "Cobb",
    ingredients: [["avocado", 10, "dice"], ["chicken", 12, "dice"], ["tomato", 10, "dice"], ["lettuce", 14, "leaf"], ["egg", 6, "wedge"], ["cheese", 8, "crumble"]],
    servesTwo: [["Avocado", "1"], ["Cooked chicken", "150 g"], ["Tomatoes", "150 g"], ["Romaine lettuce", "120 g"], ["Hard-boiled eggs", "2"], ["Blue cheese", "45 g"], ["Crisp cooked bacon", "2 strips"], ["Olive oil", "2 tbsp"], ["Red wine vinegar", "1 tbsp"], ["Dijon mustard", "1 tsp"]],
    steps: [
      "Tear the lettuce onto a platter. Dice the chicken, tomatoes and avocado. Quarter the eggs.",
      "Arrange the toppings in rows with crumbled cheese and bacon. Whisk the oil, vinegar and mustard and drizzle over."
    ]
  },
  { name: "Acar",
    ingredients: [["carrot", 16, "baton"], ["cabbage", 18, "leaf"], ["cucumber", 12, "baton"]],
    servesTwo: [["Carrot", "100 g"], ["Cabbage", "100 g"], ["Cucumber", "150 g"], ["Rice vinegar", "3 tbsp"], ["Water", "2 tbsp"], ["Sugar", "1 tbsp"], ["Salt", "½ tsp"], ["Ground turmeric", "¼ tsp"], ["Roasted peanuts", "20 g"]],
    steps: [
      "Cut the carrot and cucumber into batons. Chop the cabbage into bite-sized pieces.",
      "Warm the water, vinegar, sugar, salt and turmeric until dissolved. Pour over the vegetables.",
      "Chill for 30 minutes. Drain and top with crushed peanuts."
    ]
  },
  { name: "Niçoise",
    ingredients: [["egg", 6, "wedge"], ["tomato", 12, "wedge"], ["radish", 12, "round"], ["pepper", 10, "strip"], ["onion", 8, "crescent"]],
    servesTwo: [["Hard-boiled eggs", "2"], ["Tomatoes", "200 g"], ["Radishes", "4"], ["Green bell pepper", "½"], ["Red onion", "¼"], ["Drained canned tuna", "120 g"], ["Black olives", "10"], ["Olive oil", "2 tbsp"], ["Lemon juice", "1 tbsp"]],
    steps: [
      "Cut the eggs and tomatoes into wedges. Slice the radishes, pepper and onion thinly.",
      "Arrange the vegetables with flaked tuna, eggs and olives. Drizzle with olive oil and lemon juice."
    ]
  },
  { name: "Shirazi",
    ingredients: [["cucumber", 18, "fine"], ["onion", 14, "fine"], ["tomato", 16, "fine"]],
    servesTwo: [["Cucumber", "200 g"], ["Tomatoes", "250 g"], ["Red onion", "½"], ["Lime juice", "2 tbsp"], ["Olive oil", "1 tbsp"], ["Dried mint", "1 tsp"], ["Salt", "¼ tsp"]],
    steps: [
      "Cut the cucumber, tomatoes and onion into tiny, even cubes.",
      "Crush the mint between your fingers. Toss with the vegetables, lime juice, oil and salt."
    ]
  },
  { name: "Coleslaw",
    ingredients: [["cabbage", 22, "shred"], ["carrot", 16, "shred"]],
    servesTwo: [["White cabbage", "250 g"], ["Carrot", "100 g"], ["Mayonnaise", "3 tbsp"], ["Apple cider vinegar", "1 tbsp"], ["Dijon mustard", "1 tsp"], ["Sugar", "1 tsp"], ["Salt", "¼ tsp"]],
    steps: [
      "Shred the cabbage finely and coarsely grate the carrot.",
      "Whisk the mayonnaise, vinegar, mustard, sugar and salt. Toss with the vegetables and chill for 15 minutes."
    ]
  },
  { name: "Tabbouleh",
    ingredients: [["parsley", 26, "mince"], ["tomato", 14, "fine"], ["onion", 10, "fine"], ["lemon", 2, "wedge"]],
    servesTwo: [["Flat-leaf parsley", "80 g"], ["Tomatoes", "200 g"], ["Spring onions", "2"], ["Lemon", "1"], ["Fine bulgur", "30 g"], ["Fresh mint", "10 g"], ["Olive oil", "2 tbsp"], ["Salt", "¼ tsp"]],
    steps: [
      "Prepare the bulgur according to the package. Drain and cool it.",
      "Finely chop the herbs and spring onions. Dice the tomatoes finely.",
      "Fold everything together with oil, salt and juice from the lemon. Reserve a wedge for serving."
    ]
  },
  { name: "Kachumbari",
    ingredients: [["onion", 12, "crescent"], ["tomato", 14, "wedge"], ["avocado", 10, "dice"]],
    servesTwo: [["Red onion", "½"], ["Tomatoes", "250 g"], ["Avocado", "1"], ["Lime juice", "1 tbsp"], ["Fresh coriander", "10 g"], ["Green chilli", "½"], ["Salt", "¼ tsp"]],
    steps: [
      "Slice the onion thinly, rinse in cold water and drain. Cut the tomatoes into wedges.",
      "Dice the avocado. Gently mix with the tomatoes, onion, chopped coriander, minced chilli, lime juice and salt."
    ]
  },
  { name: "Caprese",
    ingredients: [["tomato", 16, "round"], ["cheese", 16, "round"]],
    servesTwo: [["Ripe tomatoes", "300 g"], ["Fresh mozzarella", "200 g"], ["Basil", "12 leaves"], ["Extra virgin olive oil", "2 tbsp"], ["Salt", "¼ tsp"], ["Black pepper", "⅛ tsp"]],
    steps: [
      "Slice the tomatoes and drained mozzarella into equally thick rounds.",
      "Alternate the slices on a plate. Tuck basil leaves between them, drizzle with oil and season with salt and pepper."
    ]
  },
  { name: "Garden Crunch",
    ingredients: [["carrot", 12, "shred"], ["cucumber", 14, "fine"], ["tomato", 12, "fine"], ["onion", 10, "fine"]],
    servesTwo: [["Carrot", "100 g"], ["Cucumber", "150 g"], ["Tomatoes", "200 g"], ["Red onion", "¼"], ["Fresh coriander", "10 g"], ["Fresh mint", "5 g"], ["Lemon juice", "2 tbsp"], ["Salt", "¼ tsp"]],
    steps: [
      "Grate the carrot. Finely dice the cucumber, tomatoes and onion.",
      "Chop the coriander and mint. Toss with the vegetables, lemon juice and salt."
    ]
  },
  { name: "Dakos",
    ingredients: [["bread", 8, "chunk"], ["tomato", 18, "grated"], ["cheese", 8, "crumble"]],
    servesTwo: [["Barley rusks", "2"], ["Ripe tomatoes", "250 g"], ["Feta", "80 g"], ["Olive oil", "2 tbsp"], ["Dried oregano", "½ tsp"], ["Capers", "2 tsp"]],
    steps: [
      "Lightly dampen the rusks and place one on each plate. Grate the tomatoes into a bowl.",
      "Spoon the tomatoes and juices over the rusks. Top with crumbled feta, capers, oregano and oil."
    ]
  },
  { name: "Tomato and Onion",
    ingredients: [["onion", 16, "crescent"], ["tomato", 18, "round"]],
    servesTwo: [["White onion", "½"], ["Tomatoes", "300 g"], ["Fresh coriander", "10 g"], ["Olive oil", "1 tbsp"], ["Wine vinegar", "2 tsp"], ["Salt", "¼ tsp"]],
    steps: [
      "Slice the onion into thin half-rings. Rinse in cold water and drain.",
      "Slice the tomatoes into rounds. Layer with the onion and chopped coriander. Dress with oil, vinegar and salt."
    ]
  },
  { name: "Karedok",
    ingredients: [["cucumber", 16, "strip"], ["cabbage", 20, "shred"]],
    servesTwo: [["Cucumber", "150 g"], ["White cabbage", "150 g"], ["Fresh basil", "8 leaves"], ["Roasted peanuts", "50 g"], ["Garlic", "1 clove"], ["Red chilli", "½"], ["Palm sugar", "2 tsp"], ["Lime juice", "1 tbsp"], ["Water", "3 tbsp"], ["Salt", "¼ tsp"]],
    steps: [
      "Cut the cucumber into matchsticks and shred the cabbage finely.",
      "Grind the peanuts, garlic, chilli, sugar and salt. Stir in lime juice and water.",
      "Toss the vegetables and basil with the peanut dressing."
    ]
  },
  { name: "Piyaz",
    ingredients: [["onion", 14, "crescent"], ["parsley", 12, "mince"], ["tomato", 10, "wedge"], ["egg", 4, "wedge"]],
    servesTwo: [["Red onion", "½"], ["Parsley", "20 g"], ["Tomatoes", "200 g"], ["Hard-boiled eggs", "2"], ["Drained white beans", "240 g"], ["Olive oil", "2 tbsp"], ["Wine vinegar", "1 tbsp"], ["Sumac", "1 tsp"]],
    steps: [
      "Slice the onion thinly and rub with sumac. Chop the parsley and cut the tomatoes into wedges.",
      "Toss with the beans, oil and vinegar. Arrange egg wedges on top."
    ]
  },
  { name: "Fruit Salad",
    ingredients: [["watermelon", 16, "dice"], ["pineapple", 16, "dice"], ["apple", 12, "dice"], ["mango", 12, "dice"]],
    servesTwo: [["Watermelon flesh", "150 g"], ["Peeled pineapple", "120 g"], ["Apple", "1"], ["Mango", "½"], ["Orange juice", "3 tbsp"], ["Lemon juice", "1 tbsp"], ["Fresh mint", "6 leaves"]],
    steps: [
      "Remove the apple core and peel the mango. Dice the fruit into bite-sized pieces.",
      "Toss gently with the orange and lemon juices. Chill for 10 minutes and finish with mint."
    ]
  }
];
