@@ -0,0 +1,152 @@
// Math 154 Ascent — Daily Question Bank (questions.js)
// Add up to 112 days (or more) here. Each day has 3 problems: Warm-Up, Ridge Walk, Summit Push.
//
// FORMATTING TIPS:
// - Single $ ... $ for inline math (stays on the same line as text).
// - Double $$ ... $$ for display math (centered on its own line).
// - Inside single-quoted strings ('...'), double every backslash (\\lim, \\frac, \\int)
//   and escape apostrophes as \' (e.g., f\'(x)).
// - Accepted answers are matched case-insensitively with spaces and parentheses ignored.

const DEFAULT_SETS = [
  // =========================
  // WEEK 1
  // =========================
  {
    id: 'day1',
    title: 'Day 1: Limits & Power Rule',
    problems: [
      {
        stage: 'Warm-Up',
        prompt: 'Evaluate the limit: $$\\lim_{x \\to 3} (2x^2 - 5x + 1)$$',
        answers: ['4', '4.0'],
        hint: 'Polynomials are continuous everywhere — simply substitute $x = 3$ directly into the expression.',
        solution: 'By direct substitution:\n$$2(3)^2 - 5(3) + 1 = 18 - 15 + 1 = 4.$$'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Find $f\'(2)$ if $f(x) = x^3 - 4x + 7$.',
        answers: ['8', '8.0'],
        hint: 'Apply the power rule to find $f\'(x)$ first, then plug in $x = 2$.',
        solution: 'Differentiating gives $f\'(x) = 3x^2 - 4$.\nAt $x = 2$: $f\'(2) = 3(4) - 4 = 8$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Evaluate the definite integral: $$\\int_{0}^{2} 3x^2 \\, dx$$',
        answers: ['8', '8.0'],
        hint: 'An antiderivative of $3x^2$ is $x^3$. Evaluate $x^3$ from $0$ to $2$.',
        solution: 'By the Fundamental Theorem of Calculus:\n$$\\Big[x^3\\Big]_0^2 = 2^3 - 0^3 = 8.$$'
      }
    ]
  },
  {
    id: 'day2',
    title: 'Day 2: Factoring Limits & Tangents',
    problems: [
      {
        stage: 'Warm-Up',
        prompt: 'Evaluate the limit: $$\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2}$$',
        answers: ['4', '4.0'],
        hint: 'Factor the numerator as a difference of squares: $x^2 - 4 = (x - 2)(x + 2)$.',
        solution: 'Cancel $(x - 2)$ for $x \\neq 2$:\n$$\\lim_{x \\to 2} (x + 2) = 4.$$'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Find the slope of the tangent line to $y = 4\\sqrt{x}$ at $x = 4$.',
        answers: ['1', '1.0'],
        hint: 'Rewrite $\\sqrt{x}$ as $x^{1/2}$ and use the power rule: $y\' = 2x^{-1/2}$.',
        solution: 'We have $y\' = 4 \\cdot \\frac{1}{2} x^{-1/2} = \\frac{2}{\\sqrt{x}}$.\nAt $x = 4$: $y\'(4) = \\frac{2}{2} = 1$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Evaluate: $$\\int_{1}^{3} 2x \\, dx$$',
        answers: ['8', '8.0'],
        hint: 'An antiderivative of $2x$ is $x^2$.',
        solution: '$$\\Big[x^2\\Big]_1^3 = 3^2 - 1^2 = 9 - 1 = 8.$$'
      }
    ]
  },
  {
    id: 'day3',
    title: 'Day 3: Trig Limits & Chain Rule',
    problems: [
      {
        stage: 'Warm-Up',
        prompt: 'Evaluate the trigonometric limit: $$\\lim_{x \\to 0} \\frac{\\sin(3x)}{x}$$',
        answers: ['3', '3.0'],
        hint: 'Use the standard limit $\\lim_{u \\to 0} \\frac{\\sin u}{u} = 1$ with $u = 3x$.',
        solution: 'Multiply top and bottom by $3$:\n$$\\lim_{x \\to 0} 3 \\cdot \\frac{\\sin(3x)}{3x} = 3 \\cdot 1 = 3.$$'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $g(x) = (2x + 1)^3$, what is $g\'(0)$?',
        answers: ['6', '6.0'],
        hint: 'Use the chain rule: $g\'(x) = 3(2x+1)^2 \\cdot 2$.',
        solution: 'By the chain rule, $g\'(x) = 6(2x + 1)^2$.\nEvaluating at $x = 0$: $g\'(0) = 6(1)^2 = 6$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Find $F(1) - F(0)$ if $F\'(x) = e^x$.',
        answers: ['e-1', 'e - 1'],
        hint: 'The antiderivative of $e^x$ is $e^x$ itself, and remember $e^0 = 1$.',
        solution: '$$\\int_0^1 e^x \\, dx = \\Big[e^x\\Big]_0^1 = e^1 - e^0 = e - 1.$$'
      }
    ]
  },
  {
    id: 'day4',
    title: 'Day 4: Product Rule & Critical Points',
    problems: [
      {
        stage: 'Warm-Up',
        prompt: 'Find $h\'(1)$ if $h(x) = \\frac{1}{x} + 3x$.',
        answers: ['2', '2.0'],
        hint: 'Rewrite $\\frac{1}{x}$ as $x^{-1}$, so its derivative is $-x^{-2}$.',
        solution: '$h\'(x) = -x^{-2} + 3$.\nAt $x = 1$: $h\'(1) = -1 + 3 = 2$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $f(x) = x e^x$, compute $f\'(0)$.',
        answers: ['1', '1.0'],
        hint: 'Apply the product rule: $(uv)\' = u\'v + uv\'$.',
        solution: '$f\'(x) = (1)e^x + x e^x = (1 + x)e^x$.\nAt $x = 0$: $f\'(0) = 1 \\cdot e^0 = 1$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'At what $x$-value does $f(x) = x^2 - 6x + 10$ have a local minimum?',
        answers: ['3', 'x=3'],
        hint: 'Set the first derivative $f\'(x) = 0$ and solve for $x$.',
        solution: '$f\'(x) = 2x - 6 = 0 \\implies x = 3$.\nSince $f\'\'(x) = 2 > 0$, it is a local minimum.'
      }
    ]
  },
  {
    id: 'day5',
    title: 'Day 5: Logs, Concavity & Integrals',
    problems: [
      {
        stage: 'Warm-Up',
        prompt: 'If $y = \\ln(x)$, find $\\frac{dy}{dx}$ at $x = \\frac{1}{2}$.',
        answers: ['2', '2.0'],
        hint: 'The derivative of $\\ln(x)$ is $\\frac{1}{x}$.',
        solution: '$\\frac{dy}{dx} = \\frac{1}{x}$. At $x = \\frac{1}{2}$, $\\frac{1}{1/2} = 2$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate the second derivative $f\'\'(1)$ for $f(x) = x^4 - 2x^2$.',
        answers: ['8', '8.0'],
        hint: 'First find $f\'(x) = 4x^3 - 4x$, then differentiate again.',
        solution: '$f\'\'(x) = 12x^2 - 4$.\nAt $x = 1$: $f\'\'(1) = 12(1) - 4 = 8$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Evaluate: $$\\int_{0}^{4} (x + 1) \\, dx$$',
        answers: ['12', '12.0'],
        hint: 'An antiderivative of $x + 1$ is $\\frac{1}{2}x^2 + x$.',
        solution: '$$\\left[\\frac{1}{2}x^2 + x\\right]_0^4 = \\left(\\frac{16}{2} + 4\\right) - 0 = 12.$$'
      }
    ]
  }

  // Copy a day block above, paste it below with a comma, and increment the id/title up to day112!
];
