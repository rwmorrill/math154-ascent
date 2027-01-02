// Math 154 Ascent — Daily Question Bank (questions.js)
// Complete Semester Edition — Days 1 to 112
//
// FORMATTING TIPS:
// - Single $ ... $ for inline math (stays on the same line as text).
// - Double $$ ... $$ for display math (centered on its own line).
// - Inside single-quoted strings ('...'), double every backslash (\\times, \\cdot)
//   and escape apostrophes as \' (e.g., Let\'s).
// - Accepted answers are matched case-insensitively with spaces and parentheses ignored.

const DEFAULT_SETS = [
  // =========================
  // WEEK 1
  // =========================
  {
    id: 'day1',
    title: 'Day 1',
    problems: [
      {
        stage: 'Warm-Up',
        prompt: 'Express as a single fraction in reduced form: $$\\frac14 + \\frac27$$',
        answers: ['15/28'],
        hint: 'Put under a common denominator',
        solution: '$$\\frac14 + \\frac27 = \\frac{7+2\\times 4}{28} = 15/28$$'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'What is the <strong>smallest</strong> root of $x^2+x-6$?',
        answers: ['-3', '-3.0'],
        hint: 'Roots are values of $x$ such that $x^2+x-6=0$. Start by factoring the polynomial.',
        solution: 'The polynomial factors as $x^2+x-6=(x-2)(x+3)=0$ so the roots are $x=2$ and $x=-3$. The smaller root is $x=-3$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'The circle given by $(x-2)^2+(y+5)^2=9$ has what radius?',
        answers: ['3', '3.0'],
        hint: 'The circle given by $(x-a)^2+(y-b)^2=r^2$ is centred at $(a,b)$ and has radius $r$.',
        solution: 'Comparing $(x-2)^2+(y+5)^2=9$ with $(x-a)^2+(y-b)^2=r^2$, we have $r^2 = 9$, so the radius is $r = 3$.'
      }
    ]
  },
  {
    id: 'day2',
    title: 'Day 2',
    problems: [
      {
        stage: 'Warm-Up',
        prompt: 'If $f(x)=2x+3$, then what is $f(4)$?',
        answers: ['11', '11.0'],
        hint: 'Substitute $x=4$.',
        solution: '$$f(4) = 2(4) + 3 = 8 + 3 = 11$$'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate $2\\cos(0) + 3\\sin(0)$.',
        answers: ['2', '2.0'],
        hint: '$\\cos(0)=1$ and $\\sin(0)=0$.',
        solution: '$$2\\cos(0)+3\\sin(0)= 2\\cdot 1 + 3\\cdot 0 = 2$$'
      },
      {
        stage: 'Summit Push',
        prompt: 'Evaluate $f(2)$ where $f(x)=|1+|x-3|-|x+4||$.',
        answers: ['4', '4.0'],
        hint: 'The vertical lines denote absolute value, which returns the non-negative distance that number is from 0. For example, $|-2|=2$.',
        solution: '$$f(2)=|1+|2-3|-|2+4||=|1+|-1|-|6|| = |1+1-6|=|-4|=4.$$'
      }
    ]
  },
  {
    id: 'day3',
    title: 'Day 3',
    problems: [
      {
        stage: 'Warm-Up',
        prompt: 'Solve for $x$ where $3^x=9$.',
        answers: ['2', '2.0'],
        hint: 'What value of $x$ makes $3^x$ equal to $9$? Try to think of small values of $x$.',
        solution: 'Since $3^2=9$, then we have $x=2$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'What is the <strong>smallest</strong> root of $x^2-16$?',
        answers: ['-4', '-4.0'],
        hint: 'Roots are values of $x$ such that $x^2-16=0$. Start by factoring the polynomial as a difference of squares.',
        solution: 'The polynomial factors as $x^2-16=(x-4)(x+4)=0$ so the roots are $x=\\pm4$. The smaller root is $x=-4$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'For what value of $x$ is $f(x)=\\frac{1}{x+1}+\\frac{1}{x+3}$ equal to $0$?',
        answers: ['-2', '-2.0'],
        hint: 'Put under a common denominator. This expression is equal to 0 when the numerator is equal to 0.',
        solution: '$$f(x)= \\frac{(x+3) + (x+1)}{(x+1)(x+3)} = \\frac{x+3+x+1}{(x+1)(x+3)} = \\frac{2x+4}{(x+1)(x+3)}$$ The numerator is 0 when $2x+4=0$, hence $x=-2$.'
      }
    ]
  },
  {
    id: 'day4',
    title: 'Day 4',
    problems: [
      {
        stage: 'Warm-Up',
        prompt: 'Evaluate: $$\\log_2(8)$$',
        answers: ['3', '3.0'],
        hint: '$\\log_2(8)$ is the exponent with base $2$ that is equal to $8$. In other words, $2$ to the power of what is equal to $8$?',
        solution: 'Since $2^3=8$, then we have $\\log_2(8)=3$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'What is the slope of the line passing through $(1,2)$ and $(4,8)$?',
        answers: ['2', '2.0'],
        hint: 'Use the slope formula: $\\frac{y_2 - y_1}{x_2 - x_1}$.',
        solution: '$$\\frac{8 - 2}{4 - 1} = \\frac{6}{3} = 2.$$'
      },
      {
        stage: 'Summit Push',
        prompt: 'Evaluate $8^{-2/3}$.',
        answers: ['1/4', '0.25', '.25'],
        hint: 'An exponent of $1/3$ means to take a cube root, and a negative exponent means to flip the fraction.',
        solution: 'Take the cube root first: $8^{1/3} = 2$. Raise it to the power of $-2$: $2^{-2} = \\frac{1}{2^2} = \\frac{1}{4}$.'
      }
    ]
  },
  {
    id: 'day5',
    title: 'Day 5',
    problems: [
      {
        stage: 'Warm-Up',
        prompt: 'What is $\\tan(0)$?',
        answers: ['0', '0.0'],
        hint: '$\\tan(x)=\\frac{\\sin(x)}{\\cos(x)}$',
        solution: 'Since $\\sin(0)=0$, then $\\tan(0)=0$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $f(x)=e^{x-3}+2\\log(x-2)$, then what is $f(3)$?',
        answers: ['1', '1.0'],
        hint: 'Substitute $x=3$ into the expression. Remember that $e^0 = 1$ and $\\log(1) = 0$.',
        solution: '$$f(3) = e^{3-3} + 2\\log(3-2) = e^0 + 2\\log(1) = 1 + 2(0) = 1.$$'
      },
      {
        stage: 'Summit Push',
        prompt: 'How many integers $x$ are in the domain of: $$f(x) = \\frac{\\sqrt{9 - x^2}}{x - 2}$$',
        answers: ['6', '6.0'],
        hint: 'Inside the square root cannot be negative, so $x^2\\leq 9$. It follows that $-3\\leq x \\leq 3$.',
        solution: 'Since $x^2\\leq 9$ we have $-3\\leq x \\leq 3$. The only integer possibilities are $-3,-2,-1,0,1,2,3$ (7 integers). Since we cannot divide by 0, $x\\neq 2$. It follows that there are 6 possible integers.'
      }
    ]
  },
  {
    id: 'day6',
    title: 'Day 6',
    problems: [
      {
        stage: 'Warm-Up',
        prompt: 'If $f(x)=\\sqrt{x^2}$, what is $f(-5)$?',
        answers: ['5', '5.0'],
        hint: 'Remember that $\\sqrt{x^2}=|x|$.',
        solution: 'Plugging in $x=-5$ gives $f(-5)=\\sqrt{(-5)^2}=\\sqrt{25}=5$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $f(x) = x^2 - 1$ and $g(x) = 3x - 2$, what is $f(g(2))$?',
        answers: ['15', '15.0'],
        hint: 'Evaluate $g(2)$ first.',
        solution: 'First find $g(2) = 3(2) - 2 = 4$. Then plug that into $f$: $f(4) = 4^2 - 1 = 15$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Evaluate: $$\\log_3(54) - \\log_3(2)$$',
        answers: ['3', '3.0'],
        hint: 'The quotient rule for logs is $\\log\\left(\\frac{A}{B}\\right) = \\log(A)-\\log(B)$. Also note that $54=27\\times 2$.',
        solution: 'Use the quotient rule for logs: $\\log_3\\left(\\frac{54}{2}\\right) = \\log_3(27)$. Since $3^3 = 27$, the answer is $3$.'
      }
    ]
  },
  {
    id: 'day7',
    title: 'Day 7',
    problems: [
      {
        stage: 'Warm-Up',
        prompt: 'Evaluate $-3^2$.',
        answers: ['-9', '-9.0'],
        hint: 'Exponents apply before the negative sign unless there are parentheses around $-3$.',
        solution: 'By order of operations, $-3^2 = -(3^2) = -9$ (not $(-3)^2 = 9$).'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'How many distinct real roots does $f(x) = x^4+4x^3-5x^2$ have?',
        answers: ['3', '3.0'],
        hint: 'Factor out the greatest common factor and then factor the remaining polynomial.',
        solution: 'Factor out $x^2$: $f(x) = x^2(x^2 + 4x - 5)$. The quadratic $x^2 + 4x - 5$ can be factored as $(x + 5)(x - 1)$. So $f(x) = x^2(x + 5)(x - 1)$. The distinct roots are $x = 0, -5, 1$, so there are 3 distinct roots.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Simplify and evaluate: $$\\log_2(4) + \\log_2(8)$$',
        answers: ['5', '5.0'],
        hint: 'Use the product rule for logs: $\\log_b(A) + \\log_b(B) = \\log_b(AB)$, or evaluate each logarithm separately first.',
        solution: 'Using the product rule: $$\\log_2(4 \\times 8) = \\log_2(32) = 5.$$ (Alternatively, $\\log_2(4) = 2$ and $\\log_2(8) = 3$, so $2 + 3 = 5$.)'
      }
    ]
  },

  // =========================
  // WEEK 2
  // =========================
  {
    id: 'day8',
    title: 'Day 8',
    problems: [
      {
        stage: 'Warm-Up',
        prompt: 'Evaluate $5^0 + 2^{-1}$.',
        answers: ['3/2', '1.5'],
        hint: 'Remember that $a^0 = 1$ (for $a \\neq 0$) and $a^{-1} = \\frac{1}{a}$.',
        solution: '$$5^0 + 2^{-1} = 1 + \\frac{1}{2} = \\frac{3}{2}.$$'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'What is the $y$-intercept of the line passing through $(2, 5)$ with slope $3$?',
        answers: ['-1', '-1.0'],
        hint: 'Substitute $(2, 5)$ and $m = 3$ into $y = mx + b$ and solve for $b$.',
        solution: 'From $5 = 3(2) + b$, we get $5 = 6 + b$, so $b = -1$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'What is the <strong>largest</strong> solution to $2x^2 - 10x + 12 = 0$?',
        answers: ['3', '3.0'],
        hint: 'First factor out the common factor of $2$, then factor the remaining quadratic.',
        solution: 'Factor out $2$: $2(x^2 - 5x + 6) = 0$. Factoring further gives $2(x - 2)(x - 3) = 0$, so the solutions are $x = 2$ and $x = 3$. The largest solution is $3$.'
      }
    ]
  },
  {
    id: 'day9',
    title: 'Day 9',
    problems: [
      {
        stage: 'Warm-Up',
        prompt: 'What is the value of the function $f(x) = \\frac{x + 6}{x + 2}$ when it crosses the $y$-axis?',
        answers: ['3', '3.0'],
        hint: 'To find the $y$-intercept, set $x = 0$.',
        solution: '$$f(0) = \\frac{0 + 6}{0 + 2} = \\frac{6}{2} = 3.$$'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate: $$\\sin\\left(\\frac{\\pi}{6}\\right) + \\cos(\\pi)$$',
        answers: ['-1/2', '-0.5', '-.5'],
        hint: '$\\sin\\left(\\frac{\\pi}{6}\\right) = \\frac{1}{2}$ and $\\cos(\\pi) = -1$.',
        solution: 'We have $\\sin\\left(\\frac{\\pi}{6}\\right) = \\frac{1}{2}$ and $\\cos(\\pi) = -1$. Adding them gives $\\frac{1}{2} - 1 = -\\frac{1}{2}$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Evaluate $\\sqrt{9x^2} - 3x$ when $x = -2$.',
        answers: ['12', '12.0'],
        hint: 'Remember that $\\sqrt{9x^2} = 3|x|$, not $3x$.',
        solution: 'Substituting $x = -2$: $$\\sqrt{9(-2)^2} - 3(-2) = \\sqrt{36} + 6 = 6 + 6 = 12.$$'
      }
    ]
  },
  {
    id: 'day10',
    title: 'Day 10',
    problems: [
      {
        stage: 'Warm-Up',
        prompt: 'Evaluate $\\ln(e^4)$.',
        answers: ['4', '4.0'],
        hint: 'The natural log $\\ln$ and exponential $e^x$ are inverse functions.',
        solution: 'Since $\\ln(e^x) = x$, we have $\\ln(e^4) = 4$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $f(x) = \\frac{x^2 - 9}{x - 3}$, what is $f(-3)$?',
        answers: ['0', '0.0'],
        hint: 'Simply substitute $x = -3$; the denominator is not zero there.',
        solution: '$$f(-3) = \\frac{(-3)^2 - 9}{-3 - 3} = \\frac{9 - 9}{-6} = \\frac{0}{-6} = 0.$$'
      },
      {
        stage: 'Summit Push',
        prompt: 'How many integers are in the domain of: $$h(x) = \\frac{1}{\\sqrt{5 - x}} + \\ln(x + 2)$$',
        answers: ['6', '6.0'],
        hint: 'You need $5 - x > 0$ (strictly greater, since it is in the denominator) and $x + 2 > 0$.',
        solution: 'From $5 - x > 0$ we get $x < 5$, and from $x + 2 > 0$ we get $x > -2$. The integers in $(-2, 5)$ are $-1, 0, 1, 2, 3, 4$, for a total of $6$.'
      }
    ]
  },
  {
    id: 'day11',
    title: 'Day 11',
    problems: [
      {
        stage: 'Warm-Up',
        prompt: 'Solve for $x$: $$3(x - 2) = 9$$',
        answers: ['5', '5.0'],
        hint: 'Divide both sides by $3$ first (or distribute the $3$), then add to isolate $x$.',
        solution: 'Dividing both sides by $3$ gives $x - 2 = 3$, so $x = 5$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate: $$\\frac{1}{\\frac{1}{2} + \\frac{1}{3}}$$',
        answers: ['6/5', '1.2'],
        hint: 'Combine $\\frac{1}{2} + \\frac{1}{3}$ into a single fraction first, then take the reciprocal.',
        solution: 'First add $\\frac{1}{2} + \\frac{1}{3} = \\frac{5}{6}$. Taking the reciprocal gives $\\frac{6}{5}$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Solve for $x$: $$2^{x+1} \\cdot 2^{x-1} = 16$$',
        answers: ['2', '2.0'],
        hint: 'When multiplying powers with the same base, add the exponents.',
        solution: 'Combining exponents gives $2^{(x+1)+(x-1)} = 2^{2x} = 16$. Since $16 = 2^4$, we have $2x = 4$, so $x = 2$.'
      }
    ]
  },
  {
    id: 'day12',
    title: 'Day 12',
    problems: [
      {
        stage: 'Warm-Up',
        prompt: 'Simplify and evaluate $\\frac{2^5}{2^2}$.',
        answers: ['8', '8.0'],
        hint: 'When dividing powers with the same base, subtract the exponents.',
        solution: '$$\\frac{2^5}{2^2} = 2^{5 - 2} = 2^3 = 8.$$'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate $\\tan\\left(\\frac{\\pi}{4}\\right) + \\cos\\left(\\frac{\\pi}{3}\\right)$.',
        answers: ['3/2', '1.5'],
        hint: 'Recall the special angles: $\\tan(\\pi/4) = 1$ and $\\cos(\\pi/3) = \\frac{1}{2}$.',
        solution: '$$\\tan\\left(\\frac{\\pi}{4}\\right) + \\cos\\left(\\frac{\\pi}{3}\\right) = 1 + \\frac{1}{2} = \\frac{3}{2}.$$'
      },
      {
        stage: 'Summit Push',
        prompt: 'Find the sum of all solutions to $|2x - 6| = 4$.',
        answers: ['6', '6.0'],
        hint: 'An absolute value equation $|A| = 4$ splits into two cases: $A = 4$ and $A = -4$.',
        solution: 'Case 1: $2x - 6 = 4 \\implies x = 5$. Case 2: $2x - 6 = -4 \\implies x = 1$. The sum of the solutions is $5 + 1 = 6$.'
      }
    ]
  },
  {
    id: 'day13',
    title: 'Day 13',
    problems: [
      {
        stage: 'Warm-Up',
        prompt: 'What is the maximum value of $f(x) = 3\\sin(x) + 2$?',
        answers: ['5', '5.0'],
        hint: 'The maximum value of $\\sin(x)$ is $1$.',
        solution: 'Since $-1 \\le \\sin(x) \\le 1$, the maximum value is $3(1) + 2 = 5$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate $\\log_4(8)$.',
        answers: ['3/2', '1.5'],
        hint: 'Rewrite both $4$ and $8$ as powers of $2$: $4^x = 8 \\implies (2^2)^x = 2^3$.',
        solution: 'We solve $4^x = 8$, which becomes $2^{2x} = 2^3$. Setting exponents equal gives $2x = 3$, so $x = \\frac{3}{2}$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Solve for $x$: $$\\ln(x) + \\ln(2) = \\ln(10)$$',
        answers: ['5', '5.0'],
        hint: 'Use the product rule for logs to combine the left side: $\\ln(A) + \\ln(B) = \\ln(AB)$.',
        solution: 'Combining the left side gives $\\ln(2x) = \\ln(10)$. Therefore $2x = 10$, so $x = 5$.'
      }
    ]
  },
  {
    id: 'day14',
    title: 'Day 14',
    problems: [
      {
        stage: 'Warm-Up',
        prompt: 'If $f(x) = \\frac{1}{x}$, what is $f(f(5))$?',
        answers: ['5', '5.0'],
        hint: 'First evaluate $f(5) = \\frac{1}{5}$, then take its reciprocal.',
        solution: 'We have $f(5) = \\frac{1}{5}$, so $f\\left(\\frac{1}{5}\\right) = \\frac{1}{1/5} = 5$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Solve for $x$: $4^{x - 1} = 16$.',
        answers: ['3', '3.0'],
        hint: 'Rewrite $16$ as a power of $4$.',
        solution: 'Since $16 = 4^2$, we have $4^{x - 1} = 4^2$, so $x - 1 = 2$ and $x = 3$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'If $g(x) = \\frac{\\sqrt{x^2}}{x}$, what is $g(-7) + 2g(7)$?',
        answers: ['1', '1.0'],
        hint: 'Remember that $\\sqrt{x^2} = |x|$, so $g(x) = \\frac{|x|}{x}$.',
        solution: 'We have $g(-7) = \\frac{|-7|}{-7} = -1$ and $g(7) = \\frac{|7|}{7} = 1$. Therefore, $g(-7) + 2g(7) = -1 + 2(1) = 1$.'
      }
    ]
  },
  // =========================
  // WEEK 3
  // =========================
  {
    id: 'day15',
    title: 'Day 15',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'A company sells a product for $p = 10$ dollars per unit. What is the revenue $R(5)$ from selling $5$ units?',
        answers: ['50', '50.0'],
        hint: 'Revenue is price times quantity: $R(x) = px$.',
        solution: 'Using $R(x) = px$, we get $R(5) = 10 \\times 5 = 50$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If revenue is $R(x) = 12x$ and cost is $C(x) = 50 + 7x$, what is the profit $P(10)$?',
        answers: ['0', '0.0', '.0'],
        hint: 'Profit is revenue minus cost: $P(x) = R(x) - C(x)$.',
        solution: '$P(x) = 12x - (50 + 7x) = 5x - 50$, so $P(10) = 5(10) - 50 = 0$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Evaluate: $$\\lim_{x \\to 2} (3x^2 - 4)$$',
        answers: ['8', '8.0'],
        hint: 'Since polynomials are continuous, substitute $x = 2$ directly.',
        solution: '$$\\lim_{x \\to 2} (3x^2 - 4) = 3(2^2) - 4 = 12 - 4 = 8.$$'
      }    ]
  },
  {
    id: 'day16',
    title: 'Day 16',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If a cost function is $C(x) = 100 + 5x$, what is the fixed cost?',
        answers: ['100', '100.0'],
        hint: 'Fixed cost is the cost when $x = 0$ units are produced.',
        solution: 'Setting $x = 0$ gives $C(0) = 100 + 5(0) = 100$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Find the equilibrium quantity $x$ for demand $d(x) = 30 - 2x$ and supply $s(x) = x + 6$.',
        answers: ['8', '8.0'],
        hint: 'Set $d(x) = s(x)$ and solve for $x$.',
        solution: 'Setting $30 - 2x = x + 6$ gives $24 = 3x$, so $x = 8$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Evaluate: $$\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$$',
        answers: ['6', '6.0'],
        hint: 'Direct substitution gives $0/0$. Factor the numerator as a difference of squares.',
        solution: '$$\\lim_{x \\to 3} \\frac{(x-3)(x+3)}{x-3} = \\lim_{x \\to 3}(x+3) = 6.$$'
      }    ]
  },
  {
    id: 'day17',
    title: 'Day 17',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'Evaluate: $$\\lim_{x \\to 5} 7$$',
        answers: ['7', '7.0'],
        hint: 'The limit of a constant function is always that constant.',
        solution: '$$\\lim_{x \\to 5} 7 = 7.$$'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $C(x) = 40 + 4x$, what is the average cost $\\overline{C}(10)$?',
        answers: ['8', '8.0'],
        hint: 'Average cost is $\\overline{C}(x) = \\frac{C(x)}{x}$.',
        solution: '$\\overline{C}(10) = \\frac{40 + 4(10)}{10} = \\frac{80}{10} = 8$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Evaluate: $$\\lim_{x \\to 1} \\frac{x^2 - 1}{x^2 + x - 2}$$',
        answers: ['2/3'],
        hint: 'Factor both numerator and denominator, then cancel $(x - 1)$.',
        solution: '$$\\lim_{x \\to 1} \\frac{(x-1)(x+1)}{(x-1)(x+2)} = \\lim_{x \\to 1} \\frac{x+1}{x+2} = \\frac{2}{3}.$$'
      }    ]
  },
  {
    id: 'day18',
    title: 'Day 18',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'Given demand $d(x) = 20 - x$, what is the price when $x = 12$ units are demanded?',
        answers: ['8', '8.0'],
        hint: 'Substitute $x = 12$ into $d(x)$.',
        solution: '$d(12) = 20 - 12 = 8$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate: $$\\lim_{x \\to 0} \\frac{x^2 + 3x}{x}$$',
        answers: ['3', '3.0'],
        hint: 'Factor $x$ from the numerator and cancel before substituting $x = 0$.',
        solution: '$$\\lim_{x \\to 0} \\frac{x(x+3)}{x} = \\lim_{x \\to 0}(x+3) = 3.$$'
      },
      {
        stage: 'Summit Push',
        prompt: 'Find the equilibrium price $p$ for $d(x) = 50 - 3x$ and $s(x) = 2x + 10$.',
        answers: ['26', '26.0'],
        hint: 'First find $x$ where $d(x) = s(x)$, then plug $x$ into either curve.',
        solution: '$50 - 3x = 2x + 10 \\implies 40 = 5x \\implies x = 8$. Then $p = s(8) = 2(8) + 10 = 26$.'
      }    ]
  },
  {
    id: 'day19',
    title: 'Day 19',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $R(x) = 20x$ and $C(x) = 15x + 60$, how many units must be sold to break even?',
        answers: ['12', '12.0'],
        hint: 'Break-even occurs when $P(x) = 0$, i.e., $R(x) = C(x)$.',
        solution: '$20x = 15x + 60 \\implies 5x = 60 \\implies x = 12$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate: $$\\lim_{x \\to 4} \\frac{x - 4}{\\sqrt{x} - 2}$$',
        answers: ['4', '4.0'],
        hint: 'Multiply top and bottom by the conjugate $\\sqrt{x} + 2$ (or factor $x - 4 = (\\sqrt{x}-2)(\\sqrt{x}+2)$).',
        solution: '$$\\lim_{x \\to 4} (\\sqrt{x} + 2) = \\sqrt{4} + 2 = 4.$$'
      },
      {
        stage: 'Summit Push',
        prompt: 'If $\\displaystyle \\lim_{x \\to 2} f(x) = 3$ and $\\displaystyle \\lim_{x \\to 2} g(x) = -1$, evaluate $\\displaystyle \\lim_{x \\to 2} (f(x)^2 - 2g(x))$.',
        answers: ['11', '11.0'],
        hint: 'Use the limit laws to substitute the given limit values.',
        solution: '$3^2 - 2(-1) = 9 + 2 = 11$.'
      }    ]
  },
  {
    id: 'day20',
    title: 'Day 20',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'A demand curve is $D(p) = 100 - 5p$. What is $\\displaystyle \\lim_{p \\to 0} D(p)$?',
        answers: ['100', '100.0'],
        hint: 'Substitute $p = 0$ into $D(p)$.',
        solution: '$$\\lim_{p \\to 0} (100 - 5p) = 100.$$'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate: $$\\lim_{x \\to -2} \\frac{x^2 + 5x + 6}{x + 2}$$',
        answers: ['1', '1.0'],
        hint: 'Factor the numerator as $(x + 2)(x + 3)$ and cancel.',
        solution: '$$\\lim_{x \\to -2} (x + 3) = -2 + 3 = 1.$$'
      },
      {
        stage: 'Summit Push',
        prompt: 'Evaluate: $$\\lim_{h \\to 0} \\frac{(3 + h)^2 - 9}{h}$$',
        answers: ['6', '6.0'],
        hint: 'Expand $(3 + h)^2 = 9 + 6h + h^2$, simplify, and divide by $h$.',
        solution: '$$\\lim_{h \\to 0} \\frac{6h + h^2}{h} = \\lim_{h \\to 0}(6 + h) = 6.$$'
      }    ]
  },
  {
    id: 'day21',
    title: 'Day 21',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'Express as a single fraction in reduced form: $$\\frac{2}{3} - \\frac{1}{4}$$',
        answers: ['5/12'],
        hint: 'Find a common denominator before combining the numerators.',
        solution: '$$\\frac{2}{3} - \\frac{1}{4} = \\frac{8}{12} - \\frac{3}{12} = \\frac{5}{12}.$$'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate: $$\\lim_{x \\to 9} \\frac{\\sqrt{x} - 3}{x - 9}$$',
        answers: ['1/6'],
        hint: 'Factor $x - 9 = (\\sqrt{x} - 3)(\\sqrt{x} + 3)$ and cancel.',
        solution: '$$\\lim_{x \\to 9} \\frac{1}{\\sqrt{x} + 3} = \\frac{1}{3 + 3} = \\frac{1}{6}.$$'
      },
      {
        stage: 'Summit Push',
        prompt: 'What is the variable cost per unit if the cost function is $C(x) = 500 + 15x$?',
        answers: ['15', '15.0'],
        hint: 'In $C(x) = F + vx$, $F$ is fixed cost and $v$ is variable cost per unit.',
        solution: 'The coefficient of $x$ is $15$, so the variable cost per unit is $15$.'
      }    ]
  },
  // =========================
  // WEEK 4
  // =========================
  {
    id: 'day22',
    title: 'Day 22',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'Evaluate: $$\\lim_{x \\to \\infty} \\frac{5}{x^2}$$',
        answers: ['0', '0.0', '.0'],
        hint: 'As $x \\to \\infty$, dividing a constant by $x^2$ approaches $0$.',
        solution: '$$\\lim_{x \\to \\infty} \\frac{5}{x^2} = 0.$$'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Let $f(x) = \\begin{cases} x^2 + 1 & x < 2 \\\\ 3x & x \\ge 2 \\end{cases}$. Evaluate $\\displaystyle \\lim_{x \\to 2^-} f(x)$.',
        answers: ['5', '5.0'],
        hint: 'For the left-hand limit $x \\to 2^-$, use the piece defined for $x < 2$.',
        solution: 'As $x \\to 2^-$, $x < 2$, so $f(x) = x^2 + 1$. Thus $\\displaystyle \\lim_{x \\to 2^-} (x^2 + 1) = 2^2 + 1 = 5$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'If $f(x) = \\begin{cases} 2x + c & x < 1 \\\\ 5 & x \\ge 1 \\end{cases}$ is continuous at $x = 1$, what is $c$?',
        answers: ['3', '3.0'],
        hint: 'For continuity at $x = 1$, the left-hand limit must equal the right-hand limit.',
        solution: '$2(1) + c = 5 \\implies c = 3$.'
      }    ]
  },
  {
    id: 'day23',
    title: 'Day 23',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'Evaluate: $$\\lim_{x \\to \\infty} \\frac{4x + 1}{2x - 3}$$',
        answers: ['2', '2.0'],
        hint: 'Divide numerator and denominator by $x$.',
        solution: '$$\\lim_{x \\to \\infty} \\frac{4 + 1/x}{2 - 3/x} = \\frac{4}{2} = 2.$$'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'A continuous function $f$ satisfies $f(0) = 2$, $f(1) = 3$, $f(2) = -2$, and $f(3) = 9$. Using the IVT, what is the maximum number of roots you can guarantee $f$ has?',
        answers: ['2', '2.0'],
        hint: 'By the IVT, a continuous function is guaranteed a root on any interval where it changes sign.',
        solution: '$f$ changes sign on $(1, 2)$ (from $3$ to $-2$) and on $(2, 3)$ (from $-2$ to $9$). That guarantees $2$ roots.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Evaluate: $$\\lim_{x \\to 0^+} \\frac{|x|}{x}$$',
        answers: ['1', '1.0'],
        hint: 'For $x > 0$, $|x| = x$.',
        solution: '$$\\lim_{x \\to 0^+} \\frac{x}{x} = 1.$$'
      }    ]
  },
  {
    id: 'day24',
    title: 'Day 24',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'Evaluate: $$\\lim_{x \\to \\infty} \\frac{3x^2 + 1}{x^3 + 2}$$',
        answers: ['0', '0.0', '.0'],
        hint: 'The degree of the denominator is larger than the degree of the numerator.',
        solution: 'Dividing by $x^3$ gives $\\frac{3/x + 1/x^3}{1 + 2/x^3} \\to \\frac{0}{1} = 0$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate $\\log_5(25)$.',
        answers: ['2', '2.0'],
        hint: '$5$ to what power equals $25$?',
        solution: 'Since $5^2 = 25$, $\\log_5(25) = 2$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Evaluate: $$\\lim_{x \\to 0^-} \\frac{|x|}{x}$$',
        answers: ['-1', '-1.0'],
        hint: 'For $x < 0$, $|x| = -x$.',
        solution: '$$\\lim_{x \\to 0^-} \\frac{-x}{x} = -1.$$'
      }    ]
  },
  {
    id: 'day25',
    title: 'Day 25',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $f(x)$ is continuous at $x = 4$ and $\\displaystyle \\lim_{x \\to 4} f(x) = 12$, what is $f(4)$?',
        answers: ['12', '12.0'],
        hint: 'By definition of continuity, $\\displaystyle f(a) = \\lim_{x \\to a} f(x)$.',
        solution: 'Since $f$ is continuous at $4$, $f(4) = 12$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Let $f(x) = \\begin{cases} 4 - x & x < 1 \\\\ 2x + 5 & x \\ge 1 \\end{cases}$. Evaluate $\\displaystyle \\lim_{x \\to 1^+} f(x)$.',
        answers: ['7', '7.0'],
        hint: 'For the right-hand limit $x \\to 1^+$, use the piece defined for $x \\ge 1$.',
        solution: 'As $x \\to 1^+$, $x > 1$, so $f(x) = 2x + 5$. Thus $\\displaystyle \\lim_{x \\to 1^+} (2x + 5) = 2(1) + 5 = 7$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'For what value of $k$ is $f(x) = \\begin{cases} x^2 & x \\le 2 \\\\ kx & x > 2 \\end{cases}$ continuous at $x = 2$?',
        answers: ['2', '2.0'],
        hint: 'Set the left-hand limit equal to the right-hand limit at $x = 2$.',
        solution: '$2^2 = 2k \\implies 4 = 2k \\implies k = 2$.'
      }    ]
  },
  {
    id: 'day26',
    title: 'Day 26',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'Evaluate: $$\\lim_{x \\to \\infty} \\left(10 + \\frac{500}{x}\\right)$$',
        answers: ['10', '10.0'],
        hint: 'As $x \\to \\infty$, $\\frac{500}{x} \\to 0$.',
        solution: '$$10 + 0 = 10.$$'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'What is $\\sin(\\pi/2) + \\cos(0)$?',
        answers: ['2', '2.0'],
        hint: '$\\sin(\\pi/2) = 1$ and $\\cos(0) = 1$.',
        solution: '$1 + 1 = 2$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Evaluate: $$\\lim_{x \\to -\\infty} 2^x$$',
        answers: ['0', '0.0', '.0'],
        hint: 'As $x \\to -\\infty$, $2^x = \\frac{1}{2^{|x|}}$ gets closer to $0$.',
        solution: '$$\\lim_{x \\to -\\infty} 2^x = 0.$$'
      }    ]
  },
  {
    id: 'day27',
    title: 'Day 27',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'Evaluate: $$\\lim_{x \\to \\infty} \\frac{6x^3 - x}{2x^3 + 5}$$',
        answers: ['3', '3.0'],
        hint: 'Divide the numerator and denominator by the largest power of $x$ in the denominator.',
        solution: 'Dividing numerator and denominator by $x^3$ gives $$\\lim_{x \\to \\infty} \\frac{6 - 1/x^2}{2 + 5/x^3} = \\frac{6 - 0}{2 + 0} = 3.$$'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $C(x) = 100 + 20x$, what is the limit of average cost $\\overline{C}(x)$ as $x \\to \\infty$?',
        answers: ['20', '20.0'],
        hint: '$\\overline{C}(x) = \\frac{100}{x} + 20$.',
        solution: 'As $x \\to \\infty$, $\\frac{100}{x} \\to 0$, leaving $20$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'How many values of $x$ make $f(x) = \\frac{1}{x^2 - 9}$ discontinuous?',
        answers: ['2', '2.0'],
        hint: 'A rational function is discontinuous where its denominator equals $0$.',
        solution: '$x^2 - 9 = 0 \\implies x = \\pm 3$, so there are $2$ discontinuities.'
      }    ]
  },
  {
    id: 'day28',
    title: 'Day 28',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'Evaluate: $$\\lim_{x \\to 2^+} \\frac{x^2 + 1}{x + 3}$$',
        answers: ['1', '1.0'],
        hint: 'The function is continuous at $x = 2$, so substitute directly.',
        solution: '$$\\frac{2^2 + 1}{2 + 3} = \\frac{5}{5} = 1.$$'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $f(x) = 2x - 1$, evaluate $f(3) - f(1)$.',
        answers: ['4', '4.0'],
        hint: 'Compute $f(3)$ and $f(1)$ separately.',
        solution: '$f(3) = 5$ and $f(1) = 1$, so $5 - 1 = 4$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Evaluate: $$\\lim_{x \\to -\\infty} \\frac{\\sqrt{9x^2 + 1}}{x}$$',
        answers: ['-3', '-3.0'],
        hint: 'Remember that $\\sqrt{x^2} = |x|$, and for negative $x$, $|x| = -x$. Factor the largest power of $x$ out of the square root.',
        solution: 'Factoring $x^2$ out of the square root gives $\\sqrt{9x^2 + 1} = |x|\\sqrt{9 + 1/x^2}$. Since $x \\to -\\infty$, $x < 0$, so $|x| = -x$. Therefore, $$\\lim_{x \\to -\\infty} \\frac{-x\\sqrt{9 + 1/x^2}}{x} = \\lim_{x \\to -\\infty} -\\sqrt{9 + 1/x^2} = -\\sqrt{9} = -3.$$'
      }    ]
  },
  // =========================
  // WEEK 5
  // =========================
  {
    id: 'day29',
    title: 'Day 29',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $f(x) = 5x^2$, what is $f\'(1)$?',
        answers: ['10', '10.0'],
        hint: 'Use the power rule: $\\frac{d}{dx}(x^n) = nx^{n-1}$.',
        solution: '$f\'(1) = 10(1) = 10$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate: $$\\lim_{x \\to \\infty} \\frac{2x + 7}{x - 1}$$',
        answers: ['2', '2.0'],
        hint: 'Divide the numerator and denominator by the largest power of $x$ in the denominator.',
        solution: 'Dividing by $x$ gives $$\\lim_{x \\to \\infty} \\frac{2 + 7/x}{1 - 1/x} = \\frac{2}{1} = 2.$$'
      },
      {
        stage: 'Summit Push',
        prompt: 'If $f(x) = 4x^3 - 2x + 5$, what is $f\'(1)$?',
        answers: ['10', '10.0'],
        hint: 'Differentiate term by term using the power rule.',
        solution: '$f\'(x) = 12x^2 - 2$, so $f\'(1) = 12 - 2 = 10$.'
      }    ]
  },
  {
    id: 'day30',
    title: 'Day 30',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'What is the derivative of the constant function $f(x) = 42$ at $x = 3$?',
        answers: ['0', '0.0', '.0'],
        hint: 'The derivative of any constant is $0$.',
        solution: '$f\'(x) = 0$, so $f\'(3) = 0$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Find the average rate of change of $f(x) = x^2$ from $x = 1$ to $x = 3$.',
        answers: ['4', '4.0'],
        hint: 'The average rate of change of $f$ on $[a, b]$ is $\\frac{f(b) - f(a)}{b - a}$.',
        solution: '$\\frac{9 - 1}{2} = \\frac{8}{2} = 4$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'If $f(x) = (x^2 + 1)(x + 2)$, what is $f\'(0)$?',
        answers: ['1', '1.0'],
        hint: 'Use the product rule: $\\frac{d}{dx}[f(x)g(x)] = f\'(x)g(x) + f(x)g\'(x)$.',
        solution: '$f\'(0) = 0(2) + 1(1) = 1$.'
      }    ]
  },
  {
    id: 'day31',
    title: 'Day 31',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $f(x) = 3x - 7$, what is $f\'(100)$?',
        answers: ['3', '3.0'],
        hint: 'The derivative of $mx + b$ is the slope $m$.',
        solution: '$f\'(x) = 3$ everywhere, so $f\'(100) = 3$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Let $f(x) = \\begin{cases} x^2 & x < 2 \\\\ 3x & x \\ge 2 \\end{cases}$. Evaluate $\\displaystyle \\lim_{x \\to 2^-} f(x)$.',
        answers: ['4', '4.0'],
        hint: 'For $x \\to 2^-$, $x$ approaches $2$ from values less than $2$.',
        solution: 'Using the piece for $x < 2$, $\\displaystyle \\lim_{x \\to 2^-} x^2 = 2^2 = 4$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'If $f(x) = \\frac{1}{x}$, what is $f\'(1)$?',
        answers: ['-1', '-1.0'],
        hint: 'Rewrite as $f(x) = x^{-1}$ and apply the power rule.',
        solution: '$f\'(x) = -x^{-2} = -\\frac{1}{x^2}$, so $f\'(1) = -1$.'
      }    ]
  },
  {
    id: 'day32',
    title: 'Day 32',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $f(x) = x^3$, what is $f\'(2)$?',
        answers: ['12', '12.0'],
        hint: 'Use the power rule: $\\frac{d}{dx}(x^n) = nx^{n-1}$.',
        solution: '$f\'(2) = 3(2^2) = 12$.'
      },
      {
        stage: 'Ridge Walk', 
        prompt: 'A function $f$ satisfies $f(0) = 2$, $f(1) = 3$, $f(3) = -2$, $f(4) = 9$, and has a discontinuity at $x = 2$ (and is continuous elsewhere). Using the IVT, what is the maximum number of roots you can guarantee $f$ has?',
        answers: ['1', '1.0'],
        hint: 'The IVT only applies on intervals where $f$ is continuous. It cannot be used across the discontinuity at $x = 2$.',
        solution: 'On $[0, 1]$, $f$ stays positive. Across $(1, 3)$, $f$ is discontinuous at $x = 2$, so IVT does not apply. On $[3, 4]$, $f$ is continuous and changes sign from $-2$ to $9$, guaranteeing $1$ root.'
      },
      {
        stage: 'Summit Push',
        prompt: 'If $f(x) = \\frac{x}{x + 1}$, what is $f\'(0)$?',
        answers: ['1', '1.0'],
        hint: 'Use the quotient rule: $\\frac{d}{dx}\\left[\\frac{f(x)}{g(x)}\\right] = \\frac{f\'(x)g(x) - f(x)g\'(x)}{[g(x)]^2}$.',
        solution: '$f\'(0) = \\frac{1 - 0}{1^2} = 1$.'
      }    ]
  },
  {
    id: 'day33',
    title: 'Day 33',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $f(x) = \\sqrt{x}$, what is $f\'(4)$?',
        answers: ['1/4', '0.25', '.25'],
        hint: 'Remember $\\frac{d}{dx}(\\sqrt{x}) = \\frac{1}{2\\sqrt{x}}$.',
        solution: '$f\'(4) = \\frac{1}{2\\sqrt{4}} = \\frac{1}{4}$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate: $$\\ln(e^5) - \\log_2(4)$$',
        answers: ['3', '3.0'],
        hint: '$\\ln(e^5) = 5$ and $\\log_2(4) = 2$.',
        solution: '$5 - 2 = 3$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Given $g(1) = -2$ and $g\'(1) = 3$, let $h(x) = (x^2 + 1)g(x)$. What is $h\'(1)$?',
        answers: ['2', '2.0'],
        hint: 'Use the product rule: $\\frac{d}{dx}[f(x)g(x)] = f\'(x)g(x) + f(x)g\'(x)$.',
        solution: '$h\'(1) = 2(1)(-2) + (2)(3) = -4 + 6 = 2$.'
      }    ]
  },
  {
    id: 'day34',
    title: 'Day 34',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $f(x) = x^4 - 4x$, what is the slope of the tangent line at $x = 1$?',
        answers: ['0', '0.0', '.0'],
        hint: 'The slope of the tangent line at $x = 1$ is $f\'(1)$.',
        solution: '$f\'(x) = 4x^3 - 4$, so $f\'(1) = 4 - 4 = 0$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate: $$\\lim_{x \\to \\infty} \\frac{5x^2 + 1}{x^2 + 3}$$',
        answers: ['5', '5.0'],
        hint: 'Divide the numerator and denominator by the largest power of $x$ in the denominator.',
        solution: 'Dividing by $x^2$ gives $$\\lim_{x \\to \\infty} \\frac{5 + 1/x^2}{1 + 3/x^2} = \\frac{5}{1} = 5.$$'
      },
      {
        stage: 'Summit Push',
        prompt: 'If $f(x) = x^2$ and $g(x) = 3x$, what is the derivative of $\\frac{f(x)}{g(x)}$ at $x = 3$?',
        answers: ['1/3'],
        hint: 'Simplify $\\frac{x^2}{3x} = \\frac{x}{3}$ first (for $x \\ne 0$).',
        solution: '$\\frac{d}{dx}\\left(\\frac{x}{3}\\right) = \\frac{1}{3}$.'
      }    ]
  },
  {
    id: 'day35',
    title: 'Day 35',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'For $f(x) = |x|$, at what value of $x$ is $f$ continuous but NOT differentiable?',
        answers: ['0', '0.0', '.0'],
        hint: 'Absolute value has a sharp corner where the inside is $0$.',
        solution: 'At $x = 0$, the left and right derivatives are $-1$ and $1$, so $f\'(0)$ does not exist.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'For what value of $c$ is $f(x) = \\begin{cases} 3x + c & x < 2 \\\\ x^2 + 6 & x \\ge 2 \\end{cases}$ continuous at $x = 2$?',
        answers: ['4', '4.0'],
        hint: 'For continuity at $x = 2$, the left-hand limit must equal the right-hand limit.',
        solution: 'Setting the two pieces equal at $x = 2$ gives $3(2) + c = 2^2 + 6 \\implies 6 + c = 10 \\implies c = 4$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Evaluate: $$\\lim_{h \\to 0} \\frac{(x+h)^3 - x^3}{h}$$ at $x = 2$.',
        answers: ['12', '12.0'],
        hint: 'This is the limit definition of the derivative of $f(x) = x^3$ at $x = 2$.',
        solution: '$f\'(x) = 3x^2$, so $f\'(2) = 3(4) = 12$.'
      }    ]
  },
  // =========================
  // WEEK 6
  // =========================
  {
    id: 'day36',
    title: 'Day 36',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $f(x) = e^x$, what is $f\'(0)$?',
        answers: ['1', '1.0'],
        hint: 'The derivative of $e^x$ is $e^x$.',
        solution: '$f\'(0) = e^0 = 1$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $f(x) = 2x^3 - 3x$, what is $f\'(1)$?',
        answers: ['3', '3.0'],
        hint: 'Use the power rule: $\\frac{d}{dx}(x^n) = nx^{n-1}$.',
        solution: '$f\'(1) = 6 - 3 = 3$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'If $f(x) = (2x + 1)^3$, what is $f\'(0)$?',
        answers: ['6', '6.0'],
        hint: 'Use the chain rule: $\\frac{d}{dx}[f(g(x))] = f\'(g(x))g\'(x)$.',
        solution: '$f\'(0) = 3(1)^2 \\cdot 2 = 6$.'
      }    ]
  },
  {
    id: 'day37',
    title: 'Day 37',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $f(x) = \\sin(x)$, what is $f\'(0)$?',
        answers: ['1', '1.0'],
        hint: 'The derivative of $\\sin(x)$ is $\\cos(x)$.',
        solution: '$f\'(0) = \\cos(0) = 1$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'For what value of $k$ is $f(x) = \\begin{cases} kx - 1 & x \\le 3 \\\\ 2x + 5 & x > 3 \\end{cases}$ continuous at $x = 3$?',
        answers: ['4', '4.0'],
        hint: 'Set the left-hand and right-hand limits equal at $x = 3$.',
        solution: 'At $x = 3$, $3k - 1 = 2(3) + 5 = 11 \\implies 3k = 12 \\implies k = 4$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'If $f(x) = \\ln(3x)$, what is $f\'(1)$?',
        answers: ['1', '1.0'],
        hint: 'Use the chain rule: $\\frac{d}{dx}[\\ln(g(x))] = \\frac{g\'(x)}{g(x)}$.',
        solution: '$f\'(1) = \\frac{1}{1} = 1$.'
      }    ]
  },
  {
    id: 'day38',
    title: 'Day 38',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $f(x) = \\cos(x)$, what is $f\'(\\pi/2)$?',
        answers: ['-1', '-1.0'],
        hint: 'The derivative of $\\cos(x)$ is $-\\sin(x)$.',
        solution: '$f\'(\\pi/2) = -\\sin(\\pi/2) = -1$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $f(x) = \\frac{1}{x^2}$, what is $f\'(1)$?',
        answers: ['-2', '-2.0'],
        hint: 'Rewrite as $x^{-2}$.',
        solution: '$f\'(x) = -2x^{-3}$, so $f\'(1) = -2$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'If $f(x) = e^{2x}$, what is $f\'(0)$?',
        answers: ['2', '2.0'],
        hint: 'Use the chain rule: $\\frac{d}{dx}[e^{g(x)}] = e^{g(x)}g\'(x)$.',
        solution: '$f\'(0) = 2e^0 = 2$.'
      }    ]
  },
  {
    id: 'day39',
    title: 'Day 39',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $f(x) = \\ln(x)$, what is $f\'(4)$?',
        answers: ['1/4', '0.25', '.25'],
        hint: 'The derivative of $\\ln(x)$ is $\\frac{1}{x}$.',
        solution: '$f\'(4) = \\frac{1}{4}$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate: $$\\lim_{x \\to \\infty} \\frac{8x^2 + 3}{4x^2 - 1}$$',
        answers: ['2', '2.0'],
        hint: 'Divide the numerator and denominator by the largest power of $x$ in the denominator.',
        solution: 'Dividing by $x^2$ gives $$\\lim_{x \\to \\infty} \\frac{8 + 3/x^2}{4 - 1/x^2} = \\frac{8}{4} = 2.$$'
      },
      {
        stage: 'Summit Push',
        prompt: 'If $h(x) = \\sqrt{x^2 + 3}$, what is $h\'(1)$?',
        answers: ['1/2', '0.5', '.5'],
        hint: 'Use the chain rule: $\\frac{d}{dx}[f(g(x))] = f\'(g(x))g\'(x)$.',
        solution: '$h\'(1) = \\frac{1}{\\sqrt{4}} = \\frac{1}{2}$.'
      }    ]
  },
  {
    id: 'day40',
    title: 'Day 40',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $f(x) = \\tan(x)$, what is $f\'(0)$?',
        answers: ['1', '1.0'],
        hint: '$\\frac{d}{dx}\\tan(x) = \\frac{1}{\\cos^2(x)} = \\sec^2(x)$.',
        solution: '$f\'(0) = \\frac{1}{\\cos^2(0)} = 1$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $f(x) = 3x^2 - 12x + 5$, at what value of $x$ is $f\'(x) = 0$?',
        answers: ['2', '2.0'],
        hint: 'Set $6x - 12 = 0$.',
        solution: '$6x = 12 \\implies x = 2$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'If $f(x) = \\sin(x^2+3x)$, what is $f\'(0)$?',
        answers: ['3', '3.0'],
        hint: 'Use the chain rule: $\\frac{d}{dx}[f(g(x))] = f\'(g(x))g\'(x)$.',
        solution: '$f\'(x) = (2x + 3)\\cos(x^2 + 3x)$, so $f\'(0) = (0 + 3) \\cdot \\cos(0) = 3$.'
      }    ]
  },
  {
    id: 'day41',
    title: 'Day 41',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $f(x) = e^{-x}$, what is $f\'(0)$?',
        answers: ['-1', '-1.0'],
        hint: 'Use the chain rule: $\\frac{d}{dx}[e^{g(x)}] = e^{g(x)}g\'(x)$.',
        solution: '$f\'(0) = -e^0 = -1$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Let $f(x) = \\begin{cases} \\frac{x^2 - 1}{x - 1} & x \\ne 1 \\\\ k & x = 1 \\end{cases}$. What value of $k$ makes $f$ continuous at $x = 1$?',
        answers: ['2', '2.0'],
        hint: 'For continuity at $x = 1$, we need $f(1) = \\lim_{x \\to 1} f(x)$.',
        solution: 'Factoring gives $\\lim_{x \\to 1} \\frac{(x-1)(x+1)}{x-1} = \\lim_{x \\to 1}(x+1) = 2$, so $k = 2$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'If $h(x) = f(g(x))$, with $g(2) = 5$, $g\'(2) = 3$, and $f\'(5) = 4$, what is $h\'(2)$?',
        answers: ['12', '12.0'],
        hint: 'Use the chain rule: $\\frac{d}{dx}[f(g(x))] = f\'(g(x))g\'(x)$.',
        solution: '$h\'(2) = f\'(5) \\cdot 3 = 4 \\cdot 3 = 12$.'
      }    ]
  },
  {
    id: 'day42',
    title: 'Day 42',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $f(x) = \\ln(x^5)$, what is $f\'(1)$?',
        answers: ['5', '5.0'],
        hint: 'Use log laws first: $\\ln(x^5) = 5\\ln(x)$.',
        solution: '$f\'(x) = \\frac{5}{x}$, so $f\'(1) = 5$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate: $$\\lim_{x \\to 0} \\frac{\\cos(x) - x}{e^x}$$',
        answers: ['1', '1.0'],
        hint: 'Substitute $x = 0$.',
        solution: '$\\cos(0) = 1$, $e^0 = 1$, so the limit is $\\frac{1-0}{1} = 1$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'If $f(x) = xe^x$, what is $f\'(0)$?',
        answers: ['1', '1.0'],
        hint: 'Use the product rule: $\\frac{d}{dx}[f(x)g(x)] = f\'(x)g(x) + f(x)g\'(x)$.',
        solution: '$f\'(0) = (1 + 0)e^0 = 1$.'
      }    ]
  },
  // =========================
  // WEEK 7
  // =========================
  {
    id: 'day43',
    title: 'Day 43',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $C(x) = x^2 + 10x + 50$, what is the marginal cost $C\'(5)$?',
        answers: ['20', '20.0'],
        hint: 'Marginal cost is the derivative $C\'(x)$.',
        solution: '$C\'(x) = 2x + 10$, so $C\'(5) = 2(5) + 10 = 20$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $f(x) = e^{3x}$, what is $f\'(0)$?',
        answers: ['3', '3.0'],
        hint: 'Chain rule.',
        solution: '$f\'(x) = 3e^{3x} \\implies f\'(0) = 3$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'If $f(x) = x^3 + 2x^2$, what is the second derivative $f\'\'(1)$?',
        answers: ['10', '10.0'],
        hint: 'Differentiate twice: $f\'(x) = 3x^2 + 4x$.',
        solution: '$f\'\'(x) = 6x + 4$, so $f\'\'(1) = 10$.'
      }    ]
  },
  {
    id: 'day44',
    title: 'Day 44',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $f(x) = 4x^2 + 3x + 1$, what is $f\'\'(x)$?',
        answers: ['8', '8.0'],
        hint: 'Differentiate twice.',
        solution: '$f\'(x) = 8x + 3$, $f\'\'(x) = 8$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate: $$\\lim_{x \\to \\infty} \\frac{7x + 2}{x + 100}$$',
        answers: ['7', '7.0'],
        hint: 'Divide top and bottom by $x$.',
        solution: '$\\frac{7}{1} = 7$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'If $f(x) = e^{2x}$, what is $f\'\'\'(0)$?',
        answers: ['8', '8.0'],
        hint: 'Each derivative brings down a factor of $2$. Differentiate three times.',
        solution: '$f\'\'\'(0) = 2^3 e^0 = 8$.'
      }    ]
  },
  {
    id: 'day45',
    title: 'Day 45',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $R(x) = 20x - x^2$, what is the marginal revenue $R\'(4)$?',
        answers: ['12', '12.0'],
        hint: 'Marginal revenue is $R\'(x) = 20 - 2x$.',
        solution: '$R\'(4) = 20 - 8 = 12$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $f(x) = \\cos(x)$, what is $f\'(0)$?',
        answers: ['0', '0.0', '.0'],
        hint: '$f\'(x) = -\\sin(x)$.',
        solution: '$-\\sin(0) = 0$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'What is the relative rate of change $\\frac{f\'(x)}{f(x)}$ of $f(x) = e^{3x}$ at $x = 2$?',
        answers: ['3', '3.0'],
        hint: 'Compute $f\'(x) = 3e^{3x}$ and divide by $f(x) = e^{3x}$.',
        solution: '$\\frac{3e^{3x}}{e^{3x}} = 3$ for all $x$.'
      }    ]
  },
  {
    id: 'day46',
    title: 'Day 46',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $f(x) = x^3$, what is the 4th derivative $f^{(4)}(x)$?',
        answers: ['0', '0.0', '.0'],
        hint: 'Every derivative of a degree-$3$ polynomial beyond the 3rd is $0$.',
        solution: '$f\'=3x^2$, $f\'\'=6x$, $f\'\'\'=6$, $f^{(4)}=0$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'What is the value of $\\log_3(27)$?',
        answers: ['3', '3.0'],
        hint: '$3^3 = 27$.',
        solution: '$\\log_3(27) = 3$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Given demand $f(p) = 100 - 2p$, what is the elasticity $E(p) = -\\frac{pf\'(p)}{f(p)}$ at $p = 25$?',
        answers: ['1', '1.0'],
        hint: '$f\'(p) = -2$ and $f(25) = 50$.',
        solution: '$E(25) = -\\frac{25(-2)}{50} = \\frac{50}{50} = 1$.'
      }    ]
  },
  {
    id: 'day47',
    title: 'Day 47',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'What is the relative rate of change $\\frac{f\'(x)}{f(x)}$ of $f(x) = x^2$ at $x = 2$?',
        answers: ['1', '1.0'],
        hint: 'compute $f\'(x)$ using the power rule and divide by $f(x) = x^2$.',
        solution: 'The relative rate of change is $\\frac{f\'(x)}{f(x)} = \\frac{2}{x}$. At $x = 2$, $\\frac{2}{2} = 1$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $f(x) = (x+1)^2$, what is $f\'(1)$?',
        answers: ['4', '4.0'],
        hint: 'Use the chain rule: $\\frac{d}{dx}[f(g(x))] = f\'(g(x))g\'(x)$.',
        solution: '$f\'(x) = 2(x+1)$, so $f\'(1) = 2(2) = 4$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'For $f(x) = \\sin(x)$, what is $f^{(40)}(0)$?',
        answers: ['0', '0.0', '.0'],
        hint: 'The derivatives of $\\sin(x)$ cycle every $4$ steps.',
        solution: 'Since $40$ is a multiple of $4$, $f^{(40)}(x) = \\sin(x)$, so $f^{(40)}(0) = 0$.'
      }    ]
  },
  {
    id: 'day48',
    title: 'Day 48',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $C(x) = 100 + 4x + x^2$, what is the marginal cost to produce the $11$th unit (i.e. $C\'(10)$)?',
        answers: ['24', '24.0'],
        hint: 'Compute $C\'(x) = 4 + 2x$ and evaluate at $x = 10$.',
        solution: '$C\'(10) = 4 + 20 = 24$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate: $$\\lim_{x \\to 2} \\frac{x^2 - 4}{x^2 - 2x}$$',
        answers: ['2', '2.0'],
        hint: 'Factor top as $(x-2)(x+2)$ and bottom as $x(x-2)$.',
        solution: '$$\\lim_{x \\to 2} \\frac{x+2}{x} = \\frac{4}{2} = 2.$$'
      },
      {
        stage: 'Summit Push',
        prompt: 'If demand is $f(p) = 20 - p$, find the elasticity $E(p)$ at $p = 10$.',
        answers: ['1', '1.0'],
        hint: '$E(p) = -\\frac{pf\'(p)}{f(p)}$ with $f\'(p) = -1$.',
        solution: '$E(10) = -\\frac{10(-1)}{10} = 1$.'
      }    ]
  },
  {
    id: 'day49',
    title: 'Day 49',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'What is the second derivative of $f(x) = 5x^2 - 3x + 9$?',
        answers: ['10', '10.0'],
        hint: '$f\'(x) = 10x - 3$.',
        solution: '$f\'\'(x) = 10$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $f(x) = \\ln(x)$, what is $f\'(2)$?',
        answers: ['1/2', '0.5', '.5'],
        hint: '$f\'(x) = \\frac{1}{x}$.',
        solution: '$f\'(2) = \\frac{1}{2}$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'For $f(x) = \\frac{1}{x}$, what is $f\'\'(1)$?',
        answers: ['2', '2.0'],
        hint: 'Write $f(x) = x^{-1}$ and differentiate twice.',
        solution: '$f\'(x) = -x^{-2}$ and $f\'\'(x) = 2x^{-3}$, so $f\'\'(1) = 2$.'
      }    ]
  },
  // =========================
  // WEEK 8
  // =========================
  {
    id: 'day50',
    title: 'Day 50',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'Evaluate: $$\\lim_{x \\to 0} (e^x + 4)$$',
        answers: ['5', '5.0'],
        hint: 'Substitute $x = 0$.',
        solution: '$e^0 + 4 = 1 + 4 = 5$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $f(x) = 3x^2 - 6x$, what is $f\'(1)$?',
        answers: ['0', '0.0', '.0'],
        hint: '$f\'(x) = 6x - 6$.',
        solution: '$f\'(1) = 6 - 6 = 0$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'If $R(x) = 10x$ and $C(x) = 4x + 30$, what is the break-even quantity?',
        answers: ['5', '5.0'],
        hint: 'Set $R(x) = C(x)$.',
        solution: '$10x = 4x + 30 \\implies 6x = 30 \\implies x = 5$.'
      }    ]
  },
  {
    id: 'day51',
    title: 'Day 51',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'What is $f(0)$ if $f(x) = \\frac{x^2 + 8}{x + 2}$?',
        answers: ['4', '4.0'],
        hint: 'Plug in $x = 0$.',
        solution: '$\\frac{8}{2} = 4$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate: $$\\lim_{x \\to \\infty} \\frac{3x^2 + 2}{6x^2 - 5}$$',
        answers: ['1/2', '0.5', '.5'],
        hint: 'Divide the numerator and denominator by the largest power of $x$ in the denominator.',
        solution: 'Dividing by $x^2$ gives $$\\lim_{x \\to \\infty} \\frac{3 + 2/x^2}{6 - 5/x^2} = \\frac{3}{6} = \\frac{1}{2}.$$'
      },
      {
        stage: 'Summit Push',
        prompt: 'If $f(x) = \\ln(x^2)$, what is $f\'(2)$?',
        answers: ['1', '1.0'],
        hint: 'Use the chain rule: $\\frac{d}{dx}[\\ln(g(x))] = \\frac{g\'(x)}{g(x)}$.',
        solution: '$f\'(x) = \\frac{2x}{x^2} = \\frac{2}{x}$, so $f\'(2) = \\frac{2}{2} = 1$.'
      }    ]
  },
  {
    id: 'day52',
    title: 'Day 52',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'Evaluate $2^3 \\cdot 2^{-1}$.',
        answers: ['4', '4.0'],
        hint: 'Add exponents: $3 + (-1) = 2$. Alterniatively, write $2^{-1} = \\frac{1}{2}$ and multiply.',
        solution: '$2^2 = 4$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $f(x) = e^{5x}$, what is the relative rate of change $\\frac{f\'(x)}{f(x)}$?',
        answers: ['5', '5.0'],
        hint: '$f\'(x) = 5e^{5x}$.',
        solution: '$\\frac{5e^{5x}}{e^{5x}} = 5$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Evaluate: $$\\lim_{x \\to 5} \\frac{x - 5}{x^2 - 25}$$',
        answers: ['1/10', '0.1', '.1'],
        hint: 'Factor $x^2 - 25 = (x-5)(x+5)$.',
        solution: '$$\\lim_{x \\to 5} \\frac{1}{x+5} = \\frac{1}{10}.$$'
      }    ]
  },
  {
    id: 'day53',
    title: 'Day 53',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'What is the derivative of $f(x) = 7x - 2$?',
        answers: ['7', '7.0'],
        hint: 'Linear function derivative is the slope.',
        solution: '$f\'(x) = 7$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate $\\sin(\\pi) + \\cos(0)$.',
        answers: ['1', '1.0'],
        hint: '$\\sin(\\pi) = 0$ and $\\cos(0) = 1$.',
        solution: '$0 + 1 = 1$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'If $f(x) = (x^2 + 1)^2$, what is $f\'(1)$?',
        answers: ['8', '8.0'],
        hint: 'Use the chain rule: $\\frac{d}{dx}[f(g(x))] = f\'(g(x))g\'(x)$.',
        solution: '$f\'(x) = 2(x^2 + 1)(2x)$, so $f\'(1) = 2(2)(2) = 8$.'
      }    ]
  },
  {
    id: 'day54',
    title: 'Day 54',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'A continuous function $f$ satisfies $f(-1) = -3$, $f(0) = 4$, $f(1) = -1$, and $f(2) = -5$. Using the IVT, what is the maximum number of roots you can guarantee $f$ has?',
        answers: ['2', '2.0'],
        hint: 'Count how many consecutive intervals have a sign change in $f(x)$.',
        solution: '$f$ changes sign on $(-1, 0)$ (from $-3$ to $4$) and on $(0, 1)$ (from $4$ to $-1$), guaranteeing $2$ roots.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'What is $f\'\'\'(x)$ if $f(x) = x^3 + 10x - 4$?',
        answers: ['6', '6.0'],
        hint: '$f\'(x) = 3x^2 + 10$.',
        solution: '$f\'\'\'(x) = 6$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'If $g(x) = \\frac{2x + 1}{x}$, what is $g\'(1)$?',
        answers: ['-1', '-1.0'],
        hint: 'Rewrite as $g(x) = 2 + x^{-1}$.',
        solution: '$g\'(x) = -x^{-2}$, so $g\'(1) = -1$.'
      }    ]
  },
  {
    id: 'day55',
    title: 'Day 55',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'Evaluate $\\log_{10}(100)$.',
        answers: ['2', '2.0'],
        hint: '$10^2 = 100$.',
        solution: '$\\log_{10}(100) = 2$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $f(x) = \\sqrt{x} - x$, what is $f\'(4)$?',
        answers: ['-3/4', '-0.75', '-.75'],
        hint: '$\\frac{d}{dx}(\\sqrt{x}) = \\frac{1}{2\\sqrt{x}}$.',
        solution: 'Since $f\'(x) = \\frac{1}{2\\sqrt{x}} - 1$, we have $f\'(4) = \\frac{1}{4} - 1 = -\\frac{3}{4}$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'For what value of $c$ is $f(x) = \\begin{cases} x^2 + c & x < 1 \\\\ 5x - 1 & x \\ge 1 \\end{cases}$ continuous at $x = 1$?',
        answers: ['3', '3.0'],
        hint: 'Set the left-hand limit equal to the right-hand limit at $x = 1$.',
        solution: '$\\displaystyle \\lim_{x \\to 1^-} f(x) = 1 + c$, $\\lim_{x \\to 1^+} f(x) = 5 - 1 = 4$. Setting them equal gives $1 + c = 4 \\implies c = 3$.'
      }    ]
  },
  {
    id: 'day56',
    title: 'Day 56',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'Evaluate: $$\\lim_{x \\to 0^-} \\frac{x}{\\sqrt{x^2}}$$',
        answers: ['-1', '-1.0'],
        hint: 'For $x < 0$, $\\sqrt{x^2} = |x| = -x$.',
        solution: '$$\\lim_{x \\to 0^-} \\frac{x}{-x} = -1.$$'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $f(x) = 3\\sin(x)$, what is $f\'(\\pi/3)$?',
        answers: ['1.5', '3/2'],
        hint: '$\\frac{d}{dx}(\\sin(x)) = \\cos(x)$.',
        solution: '$3\\cos(\\pi/3) = 3 \\cdot \\frac{1}{2} = 3/2$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'If $C(x) = 0.5x^2 + 4x + 20$, what is the <strong>average</strong> of the marginal cost $C\'(4)$?',
        answers: ['2', '2.0'],
        hint: '$\\overline{C\'(x)} = \\frac{C\'(x)}{x}$.',
        solution: '$C\'(4) = 4 + 4 = 8$, so the average is $\\frac{8}{4} = 2$.'
      }    ]
  },
  // =========================
  // WEEK 9
  // =========================
  {
    id: 'day57',
    title: 'Day 57',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'For the circle $x^2 + y^2 = 25$, use implicit differentiation to find $\\frac{dy}{dx}$ at $(3, 4)$.',
        answers: ['-3/4', '-0.75', '-.75'],
        hint: 'differentiate implicitly yeilds $2x + 2yy\' = 0$, so solve for $y\'$.',
        solution: 'We have $\\frac{dy}{dx} = -\\frac{x}{y}$, so at $(3, 4)$, $\\frac{dy}{dx} = -\\frac{3}{4}$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate: $$\\lim_{x \\to 1^-} (x^3 + 2|x|+\\log(x))$$',
        answers: ['3', '3.0'],
        hint: 'Direct substitution. Keep in mind that $|x| = x$ for $x \\geq 0$.',
        solution: '$1^3 + 2(1) + 0 = 3$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'What is the critical number of $f(x) = 2x^{3/2} - 6x + 5$?',
        answers: ['4', '4.0'],
        hint: 'Critical numbers are values of $x$ in the domain of $f$ where $f\'(x) = 0$ or $f\'(x)$ does not exist.',
        solution: '$f\'(x) = 3\\sqrt{x} - 6 = 0 \\implies \\sqrt{x} = 2 \\implies x = 4$.'
      }    ]
  },
  {
    id: 'day58',
    title: 'Day 58',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $f(x) = e^{2x-6}$, what is $f\'(3)$?',
        answers: ['2', '2.0'],
        hint: 'Chain rule.',
        solution: '$f\'(x) = 2e^{2x-6}$, so $f\'(3) = 2e^0 = 2$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Use the linearization of $f(x) = \\sqrt{x}$ at $a = 1$ to approximate $\\sqrt{1.1}$',
        answers: ['1.05','1+0.05','1+1/20','21/20'],
        hint: 'The linearization is $L(x) = f(1) + f\'(1)(x - 1)$ and close to $1$, $\\sqrt{x} \\approx L(x)$.',
        solution: 'Since $f(1) = 1$ and $f\'(1) = \\frac{1}{2}$, we have $L(1.1) = 1 + \\frac{1}{2}(0.1) = 1 + 0.05 = 1.05$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'What is the $x$-coordinate of the inflection point of $f(x) = x^3 - 3x^2 + 1$?',
        answers: ['1', '1.0'],
        hint: 'Set $f\'\'(x) = 0$ and check for a sign change.',
        solution: '$f\'(x) = 3x^2 - 6x$, $f\'\'(x) = 6x - 6 = 0 \\implies x = 1$.'
      }    ]
  },
  {
    id: 'day59',
    title: 'Day 59',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $y = x^2$, what is the differential $dy$ when $x = 3$ and $dx = 0.1$?',
        answers: ['0.6', '.6', '3/5', '6/10'],
        hint: '$dy = f\'(x)dx = 2x\\,dx$.',
        solution: '$dy = 2(3)(0.1) = 0.6$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $f(x) = \\ln(x^2+6)$, what is $f\'(2)$?',
        answers: ['0.4', '2/5', '0.40', '4/10','.4'],
        hint: 'Use the chain rule and evaluate at $x = 2$.',
        solution: '$f\'(x) = \\frac{1}{x^2+6} \\cdot 2x$, so $f\'(2) = 4/10 = 2/5$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'At what value of $x$ does $f(x) = x^3 - 6x^2 + 9x$ have a local maximum?',
        answers: ['1', '1.0'],
        hint: 'Find critical points $f\'(x) = 0$ and check $f\'\'(x) < 0$.',
        solution: '$f\'(x) = 3(x-1)(x-3) = 0 \\implies x=1, 3$. $f\'\'(1) = -6 < 0$ (local max).'
      }    ]
  },
  {
    id: 'day60',
    title: 'Day 60',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'Evaluate $\\displaystyle \\lim_{x \\to \\infty} \\frac{10}{x^3}$.',
        answers: ['0', '0.0', '.0'],
        hint: 'Constant over infinity.',
        solution: '$0$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'For $xy = 4$, find $\\frac{dy}{dx}$ at $(2, 2)$.',
        answers: ['-1', '-1.0'],
        hint: 'Product rule: $y + xy\' = 0 \\implies y\' = -\\frac{y}{x}$.',
        solution: 'At $(2, 2)$, $y\' = -\\frac{2}{2} = -1$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'If $f(x) = x^2 + 4x + 7$, how many inflection points does $f$ have?',
        answers: ['0', '0.0', '.0','none','no','zero'],
        hint: 'Compute $f\'\'(x)$.',
        solution: '$f\'\'(x) = 2 > 0$ everywhere, so concavity never changes ($0$ inflection points).'
      }    ]
  },
  {
    id: 'day61',
    title: 'Day 61',
    problems: [      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate $\\log_2(16)+\\tan(\\pi/4)$.',
        answers: ['5', '5.0'],
        hint: '$2^4 = 16$.',
        solution: '$4+1=5$.'

      },
      {
      stage: 'Warm-Up',
      prompt: 'Use linearization at $a = 9$ to estimate $\\sqrt{9.6}$.',
      answers: ['3.1', '3.10', '31/10', '3 + 1/10'],
      hint: '$L(x) = 3 + \\frac{1}{6}(x - 9)$.',
      solution: '$L(9.6) = 3 + \\frac{1}{6}(0.6) = 3.1$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Use the graph of $f(x)$ below to evaluate $g\'(1)$ where $$g(x) = f(f(x)+x)$$<br><img src="images/graph1.svg" alt="f(x)" style="max-width:300px; display:block; margin:10px auto;">',
        answers: ['1/2', '0.5', '.5'],
        hint: 'The chain rule: $g\'(x) = f\'(f(x)+x) \\cdot f\'(x)$.',
        solution: 'Since $f(1) = 2$, $f\'(1) = 0$, and $f\'(3) = 1/2$, we have $$g\'(1) = f\'(f(1)+1) \\cdot f\'(1) = f\'(3) \\cdot f\'(1) = 1/2 \\cdot 1 = 1/2$$'
      }    ]
  },
  {
    id: 'day62',
    title: 'Day 62',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'Using the <strong>second derivative test</strong>, what can you conclude about the critical point of $f(x) = x^4$? Write your answer as a single word: "max", "min", "neither", or "inconclusive".',
        answers: ['inconclusive'],
        hint: '$f\'(x) = 4x^3$, so there is a critical point at $x = 0$; $f\'\'(x) = 12x^2$.',
        solution: '$f\'\'(0) = 0$, so the second derivative test is inconclusive.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $C(x) = 200 + 5x$, what is $C\'(100)$?',
        answers: ['5', '5.0'],
        hint: 'Marginal cost is the derivative.',
        solution: '$5$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'For $x^2 + y^2 = 10$, what is the slope of the tangent line at $(1, 3)$?',
        answers: ['-1/3'],
        hint: '$y\' = -\\frac{x}{y}$.',
        solution: '$-\\frac{1}{3}$.'
      }    ]
  },
  {
    id: 'day63',
    title: 'Day 63',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'At what value of $x$ does $f(x) = x^2 - 8x + 12$ have a local minimum?',
        answers: ['4', '4.0'],
        hint: 'Set $f\'(x) = 0$.',
        solution: '$f\'(x) = 2x - 8 = 0 \\implies x = 4$ (since $f\'\'(x) = 2 > 0$).'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate $\\sin(\\pi/6)$.',
        answers: ['1/2', '0.5', '.5'],
        hint: 'Special angle.',
        solution: '$\\frac{1}{2}$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'If $f(x) = x^3 - 3x$, at what value of $x$ is $f$ concave down to the left and concave up to the right?',
        answers: ['0', '0.0', '.0'],
        hint: 'Find where $f\'\'(x) = 0$.',
        solution: '$f\'\'(x) = 6x = 0 \\implies x = 0$.'
      }    ]
  },
  // =========================
  // WEEK 10
  // =========================
  {
    id: 'day64',
    title: 'Day 64',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'What is the absolute maximum value of $f(x) = x^2$ on $[-2, 3]$?',
        answers: ['9', '9.0'],
        hint: 'Check critical point $x = 0$ and endpoints $x = -2, 3$.',
        solution: '$f(-2)=4, f(0)=0, f(3)=9$. Absolute max is $9$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $f(x) = \\ln(x)$, what is $f\'(1)$?',
        answers: ['1', '1.0'],
        hint: '$f\'(x) = 1/x$.',
        solution: '$1$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'A company\'s profit is $P(x) = -x^2 + 8x + 20$. How many units $x$ maximize profit?',
        answers: ['4', '4.0'],
        hint: 'Set $P\'(x) = 0$.',
        solution: '$P\'(x) = -2x + 8 = 0 \\implies x = 4$.'
      }    ]
  },
  {
    id: 'day65',
    title: 'Day 65',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'What is the absolute minimum value of $f(x) = x^2 - 4x$ on $[0, 5]$?',
        answers: ['-4', '-4.0'],
        hint: 'Critical point at $x = 2$. Check $x = 0, 2, 5$.',
        solution: '$f(0)=0, f(2)=-4, f(5)=5$. Absolute min is $-4$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'For $x^2 + y^2 = 16$, find $y\'$ at $(0, 4)$.',
        answers: ['0', '0.0', '.0'],
        hint: '$y\' = -x/y$.',
        solution: '$-0/4 = 0$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'What is the absolute maximum value of $f(x) = 3x + 2$ on $[1, 4]$?',
        answers: ['14', '14.0'],
        hint: 'A linear function with positive slope attains its max at the right endpoint.',
        solution: '$f(4) = 3(4) + 2 = 14$.'
      }    ]
  },
  {
    id: 'day66',
    title: 'Day 66',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'What is the maximum area of a rectangle with perimeter $20$?',
        answers: ['25', '25.0'],
        hint: 'Maximize $A(x) = x(10 - x)$.',
        solution: '$A\'(x) = 10 - 2x = 0 \\implies x = 5$, so $A(5) = 5 \\times 5 = 25$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate: $$\\lim_{x \\to 2} (x^2 + 3)$$',
        answers: ['7', '7.0'],
        hint: 'Direct substitution.',
        solution: '$4 + 3 = 7$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'What is the absolute minimum value of $f(x) = x^3$ on $[-2, 2]$?',
        answers: ['-8', '-8.0'],
        hint: 'Check the endpoints.',
        solution: '$f(-2) = -8$ and $f(2) = 8$. Absolute min is $-8$.'
      }    ]
  },
  {
    id: 'day67',
    title: 'Day 67',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $P(x) = -2x^2 + 40x - 100$, what value of $x$ maximizes profit?',
        answers: ['10', '10.0'],
        hint: 'Set $P\'(x) = 0$.',
        solution: '$P\'(x) = -4x + 40 = 0 \\implies x = 10$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $f(x) = e^{-2x}$, what is $f\'(0)$?',
        answers: ['-2', '-2.0'],
        hint: 'Chain rule.',
        solution: '$-2e^0 = -2$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'What is the absolute maximum of $f(x) = -x^2 + 6x$ on $[0, 10]$?',
        answers: ['9', '9.0'],
        hint: 'Critical point $x = 3$. Check $0, 3, 10$.',
        solution: '$f(3) = -9 + 18 = 9$, which is the maximum.'
      }    ]
  },
  {
    id: 'day68',
    title: 'Day 68',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'What is the absolute minimum of $f(x) = |x - 3|$ on $[0, 5]$?',
        answers: ['0', '0.0', '.0'],
        hint: 'Absolute value is always $\\ge 0$.',
        solution: '$f(3) = 0$ is the absolute minimum.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate $\\cos(\\pi)$.',
        answers: ['-1', '-1.0'],
        hint: 'Unit circle.',
        solution: '$-1$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Find the critical number $x > 0$ that minimizes $S(x) = x + \\frac{16}{x}$.',
        answers: ['4', '4.0'],
        hint: 'Set $S\'(x) = 1 - \\frac{16}{x^2} = 0$.',
        solution: '$x^2 = 16 \\implies x = 4$ (for $x > 0$).'
      }    ]
  },
  {
    id: 'day69',
    title: 'Day 69',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $R(x) = 100x - 2x^2$, what is the maximum revenue?',
        answers: ['1250', '1250.0'],
        hint: 'Set $R\'(x) = 100 - 4x = 0 \\implies x = 25$.',
        solution: '$R(25) = 2500 - 2(625) = 1250$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Find $dy$ for $y = \\sqrt{x}$ at $x = 4$, $dx = 0.4$.',
        answers: ['0.1', '.1', '1/10'],
        hint: '$dy = \\frac{1}{2\\sqrt{x}}dx$.',
        solution: '$\\frac{1}{4}(0.4) = 0.1$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'What is the absolute maximum value of $f(x) = 5\\sin(x)$ on $[0, 2\\pi]$?',
        answers: ['5', '5.0'],
        hint: 'The maximum of $\\sin(x)$ is $1$.',
        solution: '$5(1) = 5$.'
      }    ]
  },
  {
    id: 'day70',
    title: 'Day 70',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'For $f(x) = x^2 + 1$ on $[1, 4]$, what is the absolute maximum value?',
        answers: ['17', '17.0'],
        hint: 'Evaluate at $x = 1$ and $x = 4$.',
        solution: '$f(4) = 16 + 1 = 17$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate $\\displaystyle \\lim_{x \\to \\infty} \\frac{4x^3}{x^3 + 2}$.',
        answers: ['4', '4.0'],
        hint: 'Divide the numerator and denominator by the largest power of $x$ in the denominator.',
        solution: 'Dividing by $x^3$ gives $$\\lim_{x \\to \\infty} \\frac{4}{1 + 2/x^3} = \\frac{4}{1} = 4.$$'
      },
      {
        stage: 'Summit Push',
        prompt: 'A box with square base has volume $V = x^2 y = 64$. What is the side length $x$ that minimizes surface area (a cube)?',
        answers: ['4', '4.0'],
        hint: 'A cube has $x = y$, so $x^3 = 64$.',
        solution: '$x = 4$.'
      }    ]
  },
  // =========================
  // WEEK 11
  // =========================
  {
    id: 'day71',
    title: 'Day 71',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $F(x)$ is an antiderivative of $f(x) = 2x$ with $F(0) = 0$, what is $F(3)$?',
        answers: ['9', '9.0'],
        hint: '$F(x) = x^2 + C$.',
        solution: 'With $F(0) = 0$, $C = 0$, so $F(3) = 3^2 = 9$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'What is the critical point of $f(x) = x^2 - 10x$?',
        answers: ['5', '5.0'],
        hint: '$f\'(x) = 2x - 10 = 0$.',
        solution: '$x = 5$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'If $\\displaystyle F(x) = \\int 3x^2\\,dx$ and $F(1) = 5$, what is the constant of integration $C$?',
        answers: ['4', '4.0'],
        hint: '$F(x) = x^3 + C$.',
        solution: '$F(1) = 1 + C = 5 \\implies C = 4$.'
      }    ]
  },
  {
    id: 'day72',
    title: 'Day 72',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $f\'(x) = 6x$ and $f(0) = 2$, what is $f(2)$?',
        answers: ['14', '14.0'],
        hint: 'Antiderivative is $f(x) = 3x^2 + C$.',
        solution: '$f(0) = 2 \\implies C = 2$, so $f(2) = 12 + 2 = 14$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate $\\ln(e^7)$.',
        answers: ['7', '7.0'],
        hint: 'Inverse functions.',
        solution: '$7$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'If $\\displaystyle F(x) = \\int \\frac{1}{x}\\,dx$ (for $x > 0$) and $F(1) = 3$, what is $F(e)$?',
        answers: ['4', '4.0'],
        hint: '$F(x) = \\ln(x) + C$.',
        solution: '$F(1) = 0 + C = 3 \\implies C = 3$, so $F(e) = \\ln(e) + 3 = 4$.'
      }    ]
  },
  {
    id: 'day73',
    title: 'Day 73',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $C\'(x) = 10$ and fixed cost is $C(0) = 50$, what is $C(4)$?',
        answers: ['90', '90.0'],
        hint: '$C(x) = 10x + 50$.',
        solution: '$C(4) = 40 + 50 = 90$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'What is the absolute max of $f(x) = 4 - x^2$ on $[-3, 3]$?',
        answers: ['4', '4.0'],
        hint: 'Max occurs at $x = 0$.',
        solution: '$f(0) = 4$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'In the integral $\\displaystyle \\int 2x e^{x^2}\\,dx$, if $u = x^2$, then $du = k x\\,dx$. What is $k$?',
        answers: ['2', '2.0'],
        hint: 'Differentiate $u = x^2$.',
        solution: '$\\frac{du}{dx} = 2x$, so $k = 2$.'
      }    ]
  },
  {
    id: 'day74',
    title: 'Day 74',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $F(x) = e^x + C$ is the antiderivative of $e^x$ satisfying $F(0) = 1$, what is $C$?',
        answers: ['0', '0.0', '.0'],
        hint: '$F(0) = e^0 + C = 1 + C$.',
        solution: '$1 + C = 1 \\implies C = 0$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Let $f(x) = \\begin{cases} 2x + 1 & x < 3 \\\\ x^2 - 4 & x \\ge 3 \\end{cases}$. Evaluate $\\displaystyle \\lim_{x \\to 3^+} f(x)$.',
        answers: ['5', '5.0'],
        hint: 'For $x \\to 3^+$, use the piece defined for $x \\ge 3$.',
        solution: 'As $x \\to 3^+$, $f(x) = x^2 - 4$, so the limit is $3^2 - 4 = 5$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'If $\\displaystyle F(x) = \\int 2x(x^2 + 1)^3\\,dx$ with $F(0) = 0$, what is $F(1)$?',
        answers: ['15/4', '3.75'],
        hint: 'Let $u = x^2 + 1$, so $F(x) = \\frac{1}{4}(x^2 + 1)^4 + C$.',
        solution: '$F(0) = \\frac{1}{4} + C = 0 \\implies C = -\\frac{1}{4}$. Thus $F(1) = \\frac{16}{4} - \\frac{1}{4} = \\frac{15}{4}$.'
      }    ]
  },
  {
    id: 'day75',
    title: 'Day 75',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'What is the value of $k$ if $\\displaystyle \\int 4x^3\\,dx = kx^4 + C$?',
        answers: ['1', '1.0'],
        hint: 'Power rule for integration: $\\displaystyle \\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C$.',
        solution: '$\\displaystyle \\int 4x^3\\,dx = \\frac{4x^4}{4} + C = x^4 + C$, so $k = 1$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $f(x) = x^3 - 3x$, what is $f\'(2)$?',
        answers: ['9', '9.0'],
        hint: '$f\'(x) = 3x^2 - 3$.',
        solution: '$f\'(2) = 12 - 3 = 9$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'If $\\displaystyle \\int e^{5x}\\,dx = k e^{5x} + C$, what is $k$?',
        answers: ['1/5', '0.2', '.2'],
        hint: 'Use $u = 5x$, $du = 5dx$.',
        solution: '$\\frac{1}{5}e^{5x} + C$, so $k = \\frac{1}{5}$.'
      }    ]
  },
  {
    id: 'day76',
    title: 'Day 76',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $f(x) = \\cos(x)$ and $F(x)$ is its antiderivative with $F(0) = 0$, what is $F(\\pi/2)$?',
        answers: ['1', '1.0'],
        hint: '$F(x) = \\sin(x) + C$.',
        solution: '$F(0) = 0 \\implies C = 0$, so $F(\\pi/2) = \\sin(\\pi/2) = 1$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate $\\tan(\\pi/4)$.',
        answers: ['1', '1.0'],
        hint: 'Special angle.',
        solution: '$1$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'If $\\displaystyle \\int \\sin(2x)\\,dx = k\\cos(2x) + C$, what is $k$?',
        answers: ['-1/2', '-0.5', '-.5'],
        hint: 'Differentiate $\\cos(2x)$ to check.',
        solution: '$\\frac{d}{dx}\\left(-\\frac{1}{2}\\cos(2x)\\right) = \\sin(2x)$, so $k = -\\frac{1}{2}$.'
      }    ]
  },
  {
    id: 'day77',
    title: 'Day 77',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $R\'(x) = 50 - 2x$ and $R(0) = 0$, what is $R(10)$?',
        answers: ['400', '400.0'],
        hint: '$R(x) = 50x - x^2 + C$ with $C = 0$.',
        solution: '$R(10) = 500 - 100 = 400$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'What is $f\'\'(1)$ if $f(x) = x^4$?',
        answers: ['12', '12.0'],
        hint: '$f\'\'(x) = 12x^2$.',
        solution: '$12$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'If $\\displaystyle \\int 6\\sqrt{x}\\,dx = k x^{3/2} + C$, what is $k$?',
        answers: ['4', '4.0'],
        hint: '$\\displaystyle \\int x^{1/2}\\,dx = \\frac{2}{3}x^{3/2} + C$.',
        solution: '$6 \\cdot \\frac{2}{3} = 4$.'
      }    ]
  },
  // =========================
  // WEEK 12
  // =========================
  {
    id: 'day78',
    title: 'Day 78',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'Evaluate: $$\\int_0^3 4\\,dx$$',
        answers: ['12', '12.0'],
        hint: 'Area of a rectangle of width $3$ and height $4$.',
        solution: '$4 \\times (3 - 0) = 12$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'What is $f\'(0)$ if $f(x) = 5e^x$?',
        answers: ['5', '5.0'],
        hint: '$f\'(x) = 5e^x$.',
        solution: '$5$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Evaluate: $$\\int_0^2 2x\\,dx$$',
        answers: ['4', '4.0'],
        hint: 'Antiderivative is $x^2$. Evaluate from $0$ to $2$.',
        solution: '$2^2 - 0^2 = 4$.'
      }    ]
  },
  {
    id: 'day79',
    title: 'Day 79',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'Evaluate: $$\\int_5^5 (x^2 + 3x + 1)\\,dx$$',
        answers: ['0', '0.0', '.0'],
        hint: 'Any definite integral from $a$ to $a$ is $0$.',
        solution: '$\\displaystyle \\int_a^a f(x)\\,dx = 0$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $\\displaystyle F(x) = \\int_1^x (t^2 + 1)\\,dt$, what is $F\'(3)$?',
        answers: ['10', '10.0'],
        hint: 'By FTC Part 1, $F\'(x) = x^2 + 1$.',
        solution: '$F\'(3) = 3^2 + 1 = 10$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Evaluate: $$\\int_0^1 3x^2\\,dx$$',
        answers: ['1', '1.0'],
        hint: 'Antiderivative is $x^3$.',
        solution: '$1^3 - 0^3 = 1$.'
      }    ]
  },
  {
    id: 'day80',
    title: 'Day 80',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $\\displaystyle \\int_0^4 f(x)\\,dx = 6$, what is $\\displaystyle \\int_0^4 2f(x)\\,dx$?',
        answers: ['12', '12.0'],
        hint: 'Pull the constant $2$ outside the integral.',
        solution: '$2 \\times 6 = 12$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate $\\displaystyle \\lim_{x \\to \\infty} \\frac{2x + 5}{x}$.',
        answers: ['2', '2.0'],
        hint: 'Divide by $x$.',
        solution: '$2$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Evaluate: $$\\int_{-2}^2 x^3\\,dx$$',
        answers: ['0', '0.0', '.0'],
        hint: '$x^3$ is an odd function on a symmetric interval $[-2, 2]$.',
        solution: 'The negative and positive areas cancel, giving $0$.'
      }    ]
  },
  {
    id: 'day81',
    title: 'Day 81',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $\\displaystyle \\int_1^3 f(x)\\,dx = 5$ and $\\displaystyle \\int_3^7 f(x)\\,dx = 8$, what is $\\displaystyle \\int_1^7 f(x)\\,dx$?',
        answers: ['13', '13.0'],
        hint: 'Add adjacent intervals.',
        solution: '$5 + 8 = 13$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $f(x) = x^2 - 4$, what is the absolute minimum on $[-1, 3]$?',
        answers: ['-4', '-4.0'],
        hint: 'Min occurs at $x = 0$.',
        solution: '$f(0) = -4$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Evaluate: $$\\int_1^e \\frac{1}{x}\\,dx$$',
        answers: ['1', '1.0'],
        hint: 'Antiderivative is $\\ln|x|$.',
        solution: '$\\ln(e) - \\ln(1) = 1 - 0 = 1$.'
      }    ]
  },
  {
    id: 'day82',
    title: 'Day 82',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $\\displaystyle \\int_0^5 f(x)\\,dx = 7$, what is $\\displaystyle \\int_5^0 f(x)\\,dx$?',
        answers: ['-7', '-7.0'],
        hint: 'Reversing limits negates the integral.',
        solution: '$-7$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'What is the derivative of $f(x) = \\ln(5x)$ at $x = 1$?',
        answers: ['1', '1.0'],
        hint: '$f\'(x) = 1/x$.',
        solution: '$1$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Evaluate: $$\\int_0^{2\\pi} \\sin(x)\\,dx$$',
        answers: ['0', '0.0', '.0'],
        hint: 'The area above the $x$-axis on $[0, \\pi]$ cancels the area below on $[\\pi, 2\\pi]$.',
        solution: '$[-\\cos(x)]_0^{2\\pi} = -1 - (-1) = 0$.'
      }    ]
  },
  {
    id: 'day83',
    title: 'Day 83',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'In a Riemann sum on $[2, 10]$ with $n = 4$ equal subintervals, what is $\\Delta x$?',
        answers: ['2', '2.0'],
        hint: '$\\Delta x = \\frac{b - a}{n}$.',
        solution: '$\\Delta x = \\frac{10 - 2}{4} = 2$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $f(x) = 3x^2 - 6x$, at what $x$ is $f\'(x) = 0$?',
        answers: ['1', '1.0'],
        hint: '$6x - 6 = 0$.',
        solution: '$x = 1$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Evaluate: $$\\int_0^2 (x + 1)\\,dx$$',
        answers: ['4', '4.0'],
        hint: 'Antiderivative is $\\frac{x^2}{2} + x$.',
        solution: '$\\left(\\frac{4}{2} + 2\\right) - 0 = 4$.'
      }    ]
  },
  {
    id: 'day84',
    title: 'Day 84',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $\\displaystyle F(x) = \\int_0^{x^2} (t + 1)\\,dt$, what is $F\'(1)$?',
        answers: ['4', '4.0'],
        hint: 'FTC Part 1 with chain rule: $F\'(x) = (x^2 + 1) \\cdot 2x$.',
        solution: '$F\'(1) = (1 + 1) \\cdot 2 = 4$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate $\\log_3(9)$.',
        answers: ['2', '2.0'],
        hint: '$3^2 = 9$.',
        solution: '$2$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Evaluate: $$\\int_0^3 2x\\,dx$$',
        answers: ['9', '9.0'],
        hint: 'Antiderivative is $x^2$.',
        solution: '$3^2 - 0^2 = 9$.'
      }    ]
  },
  // =========================
  // WEEK 13
  // =========================
  {
    id: 'day85',
    title: 'Day 85',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'What is the average value of $f(x) = 6$ on $[2, 10]$?',
        answers: ['6', '6.0'],
        hint: 'The average value of a constant function is that constant.',
        solution: '$\\displaystyle \\frac{1}{10-2}\\int_2^{10} 6\\,dx = \\frac{48}{8} = 6$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate $\\displaystyle \\int_0^1 2x\\,dx$.',
        answers: ['1', '1.0'],
        hint: '$x^2|_0^1$.',
        solution: '$1$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'What is the average value of $f(x) = 2x$ on $[0, 4]$?',
        answers: ['4', '4.0'],
        hint: '$\\displaystyle f_{\\text{avg}} = \\frac{1}{4}\\int_0^4 2x\\,dx$.',
        solution: '$\\frac{1}{4}[x^2]_0^4 = \\frac{16}{4} = 4$.'
      }    ]
  },
  {
    id: 'day86',
    title: 'Day 86',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'Find the area between $y = 5$ and $y = 2$ on $[0, 4]$.',
        answers: ['12', '12.0'],
        hint: '$\\displaystyle \\int_0^4 (5 - 2)\\,dx$.',
        solution: '$3 \\times 4 = 12$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $f(x) = e^{4x}$, what is $f\'(0)$?',
        answers: ['4', '4.0'],
        hint: 'Chain rule.',
        solution: '$4$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'What is the area between $y = x$ and $y = 0$ on $[0, 6]$?',
        answers: ['18', '18.0'],
        hint: 'Triangle with base $6$ and height $6$.',
        solution: '$\\frac{1}{2}(6)(6) = 18$.'
      }    ]
  },
  {
    id: 'day87',
    title: 'Day 87',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $\\displaystyle \\int_0^2 f(x)\\,dx = 10$, what is the average value of $f$ on $[0, 2]$?',
        answers: ['5', '5.0'],
        hint: 'Divide the integral by the interval length $b - a = 2$.',
        solution: '$\\frac{10}{2} = 5$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate $\\displaystyle \\lim_{x \\to 0} \\frac{x^2 + x}{x}$.',
        answers: ['1', '1.0'],
        hint: 'Factor $x$.',
        solution: '$1$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Find the area enclosed by $y = x^2$ and $y = x$ on $[0, 1]$.',
        answers: ['1/6'],
        hint: '$\\displaystyle \\int_0^1 (x - x^2)\\,dx = \\frac{1}{2} - \\frac{1}{3}$.',
        solution: '$\\frac{3 - 2}{6} = \\frac{1}{6}$.'
      }    ]
  },
  {
    id: 'day88',
    title: 'Day 88',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'For a linear demand curve $d(x) = 10 - x$ with equilibrium $\\overline{x} = 4$, $\\overline{p} = 6$, what is the consumer surplus?',
        answers: ['8', '8.0'],
        hint: 'CS is the area of the triangle above $p = 6$ with base $4$ and height $10 - 6 = 4$.',
        solution: '$\\frac{1}{2}(4)(4) = 8$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $f(x) = x^3$, what is $f\'\'(1)$?',
        answers: ['6', '6.0'],
        hint: '$f\'\'(x) = 6x$.',
        solution: '$6$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'For a linear supply curve $s(x) = x$ with equilibrium $\\overline{x} = 4$, $\\overline{p} = 4$, what is the producer surplus?',
        answers: ['8', '8.0'],
        hint: 'PS is the triangle below $p = 4$ with base $4$ and height $4$.',
        solution: '$\\frac{1}{2}(4)(4) = 8$.'
      }    ]
  },
  {
    id: 'day89',
    title: 'Day 89',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'What is the average value of $f(x) = 3x^2$ on $[0, 2]$?',
        answers: ['4', '4.0'],
        hint: '$\\displaystyle \\frac{1}{2}\\int_0^2 3x^2\\,dx = \\frac{1}{2}[x^3]_0^2$.',
        solution: '$\\frac{8}{2} = 4$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $\\displaystyle F(x) = \\int_2^x t^3\\,dt$, what is $F\'(2)$?',
        answers: ['8', '8.0'],
        hint: 'FTC Part 1.',
        solution: '$2^3 = 8$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Find the area between $y = 4$ and $y = x^2$ from $x = 0$ to $x = 2$.',
        answers: ['16/3'],
        hint: '$\\displaystyle \\int_0^2 (4 - x^2)\\,dx = \\left[4x - \\frac{x^3}{3}\\right]_0^2$.',
        solution: '$8 - \\frac{8}{3} = \\frac{16}{3}$.'
      }    ]
  },
  {
    id: 'day90',
    title: 'Day 90',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $d(x) = 20 - 2x$ and $\\overline{x} = 5$, $\\overline{p} = 10$, what is the consumer surplus?',
        answers: ['25', '25.0'],
        hint: 'Triangle with base $5$ and height $20 - 10 = 10$.',
        solution: '$\\frac{1}{2}(5)(10) = 25$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate $\\cos(\\pi/3)$.',
        answers: ['1/2', '0.5', '.5'],
        hint: 'Special angle.',
        solution: '$\\frac{1}{2}$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'What is the total area under $y = |x|$ from $x = -3$ to $x = 3$?',
        answers: ['9', '9.0'],
        hint: 'Two triangles, each with base $3$ and height $3$.',
        solution: '$2 \\times \\frac{1}{2}(3)(3) = 9$.'
      }    ]
  },
  {
    id: 'day91',
    title: 'Day 91',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $\\displaystyle \\int_1^5 f(x)\\,dx = 20$, what is $f_{\\text{avg}}$ on $[1, 5]$?',
        answers: ['5', '5.0'],
        hint: 'Divide by $5 - 1 = 4$.',
        solution: '$\\frac{20}{4} = 5$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $R(x) = 12x$ and $C(x) = 40 + 8x$, what is the break-even quantity?',
        answers: ['10', '10.0'],
        hint: '$12x = 40 + 8x$.',
        solution: '$x = 10$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Find the area between $y = 2x$ and $y = x$ on $[0, 4]$.',
        answers: ['8', '8.0'],
        hint: '$\\displaystyle \\int_0^4 x\\,dx = \\frac{x^2}{2}|_0^4$.',
        solution: '$\\frac{16}{2} = 8$.'
      }    ]
  },
  // =========================
  // WEEK 14
  // =========================
  {
    id: 'day92',
    title: 'Day 92',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'What is the Gini index of a country with total income equality ($f(x) = x$)?',
        answers: ['0', '0.0', '.0'],
        hint: 'Gini index is $\\displaystyle 2\\int_0^1 (x - f(x))\\,dx$.',
        solution: '$\\displaystyle 2\\int_0^1 (x - x)\\,dx = 0$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate $\\displaystyle \\int_0^2 3x^2\\,dx$.',
        answers: ['8', '8.0'],
        hint: '$x^3|_0^2$.',
        solution: '$8$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'What is the simple interest earned on $P = 1000$ at $r = 5\\%$ for $t = 2$ years?',
        answers: ['100', '100.0'],
        hint: 'Use $I = Prt$.',
        solution: '$1000(0.05)(2) = 100$.'
      }    ]
  },
  {
    id: 'day93',
    title: 'Day 93',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $f(x) = x^2$ is a Lorenz curve, what is $f(0.5)$?',
        answers: ['0.25', '.25', '1/4'],
        hint: 'Substitute $x = 0.5$ into $f(x) = x^2$.',
        solution: '$(0.5)^2 = 0.25$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'What is the Gini index of a country with total inequality?',
        answers: ['1', '1.0'],
        hint: 'The Gini index ranges from $0$ (equality) to $1$ (total inequality).',
        solution: 'Total inequality corresponds to Gini index $= 1$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Find the accumulated value of $P = 1000$ at $r = 10\\%$ compounded annually for $t = 2$ years.',
        answers: ['1210', '1210.0'],
        hint: '$A = P(1 + r)^t$.',
        solution: '$1000(1.1)^2 = 1000(1.21) = 1210$.'
      }    ]
  },
  {
    id: 'day94',
    title: 'Day 94',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'Find the Gini index for the Lorenz curve $f(x) = x^2$.',
        answers: ['1/3'],
        hint: '$\\displaystyle G = 2\\int_0^1 (x - x^2)\\,dx$.',
        solution: '$2\\left(\\frac{1}{2} - \\frac{1}{3}\\right) = 2\\left(\\frac{1}{6}\\right) = \\frac{1}{3}$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate $\\displaystyle \\lim_{x \\to \\infty} \\frac{5x^2}{x^2 + 1}$.',
        answers: ['5', '5.0'],
        hint: 'Divide the numerator and denominator by the largest power of $x$ in the denominator.',
        solution: 'Dividing by $x^2$ gives $$\\lim_{x \\to \\infty} \\frac{5}{1 + 1/x^2} = \\frac{5}{1} = 5.$$'
      },
      {
        stage: 'Summit Push',
        prompt: 'In $A = P(1 + r/m)^{mt}$, what is $m$ for quarterly compounding?',
        answers: ['4', '4.0'],
        hint: 'There are $4$ quarters in a year.',
        solution: '$m = 4$.'
      }    ]
  },
  {
    id: 'day95',
    title: 'Day 95',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'What is the value of $f(0)$ for ANY Lorenz curve $f(x)$?',
        answers: ['0', '0.0', '.0'],
        hint: 'The bottom $0\\%$ of the population earns $0\\%$ of the income.',
        solution: '$f(0) = 0$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $f(x) = \\sin(x)$, what is $f\'(\\pi)$?',
        answers: ['-1', '-1.0'],
        hint: '$\\cos(\\pi) = -1$.',
        solution: '$-1$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Find the effective interest rate (as a decimal) for $r = 10\\%$ compounded semi-annually ($m = 2$).',
        answers: ['0.1025', '.1025'],
        hint: '$r_{\\text{eff}} = (1 + r/m)^m - 1$.',
        solution: '$(1.05)^2 - 1 = 1.1025 - 1 = 0.1025$.'
      }    ]
  },
  {
    id: 'day96',
    title: 'Day 96',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'In $A = Pe^{rt}$, if $P = 100$, $r = 0.05$, $t = 0$, what is $A$?',
        answers: ['100', '100.0'],
        hint: 'At $t = 0$, $e^0 = 1$.',
        solution: '$A = 100e^0 = 100$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'What is the absolute max of $f(x) = x^2$ on $[-3, 2]$?',
        answers: ['9', '9.0'],
        hint: 'Check endpoints.',
        solution: '$f(-3) = 9$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'What is the Gini index for the Lorenz curve $f(x) = x^3$?',
        answers: ['1/2', '0.5', '.5'],
        hint: '$\\displaystyle G = 2\\int_0^1 (x - x^3)\\,dx$.',
        solution: '$2\\left(\\frac{1}{2} - \\frac{1}{4}\\right) = 2\\left(\\frac{1}{4}\\right) = \\frac{1}{2}$.'
      }    ]
  },
  {
    id: 'day97',
    title: 'Day 97',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'How many compounding periods per year $m$ correspond to monthly compounding?',
        answers: ['12', '12.0'],
        hint: 'There are $12$ months in a year.',
        solution: '$m = 12$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate $\\displaystyle \\int_0^1 4x^3\\,dx$.',
        answers: ['1', '1.0'],
        hint: '$x^4|_0^1$.',
        solution: '$1$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'If $P = 2000$ earns simple interest at $r = 5\\%$ for $t = 4$ years, what is the accumulated value $A = P(1 + rt)$?',
        answers: ['2400', '2400.0'],
        hint: '$2000(1 + 0.05 \\times 4)$.',
        solution: '$2000(1.2) = 2400$.'
      }    ]
  },
  {
    id: 'day98',
    title: 'Day 98',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'What is the value of $f(1)$ for ANY Lorenz curve $f(x)$?',
        answers: ['1', '1.0'],
        hint: 'The bottom $100\\%$ of the population earns $100\\%$ of the income.',
        solution: '$f(1) = 1$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'What is the derivative of $f(x) = e^{2x}$ at $x = 0$?',
        answers: ['2', '2.0'],
        hint: '$2e^0$.',
        solution: '$2$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'If you invest $P = 500$ at $10\\%$ compounded annually for $1$ year, how much interest do you earn?',
        answers: ['50', '50.0'],
        hint: '$I = 500(0.10)$.',
        solution: '$50$.'
      }    ]
  },
  // =========================
  // WEEK 15
  // =========================
  {
    id: 'day99',
    title: 'Day 99',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'Evaluate $\\displaystyle \\lim_{x \\to 3} (2x + 1)$.',
        answers: ['7', '7.0'],
        hint: 'Substitute $x = 3$.',
        solution: '$2(3) + 1 = 7$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $f(x) = x^3 - 3x$, what is $f\'(1)$?',
        answers: ['0', '0.0', '.0'],
        hint: '$f\'(x) = 3x^2 - 3$.',
        solution: '$3 - 3 = 0$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Evaluate $\\displaystyle \\int_0^2 6x^2\\,dx$.',
        answers: ['16', '16.0'],
        hint: 'Antiderivative is $2x^3$.',
        solution: '$2(8) - 0 = 16$.'
      }    ]
  },
  {
    id: 'day100',
    title: 'Day 100',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'Evaluate $\\log_2(32)$.',
        answers: ['5', '5.0'],
        hint: '$2^5 = 32$.',
        solution: '$5$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Find the equilibrium quantity for $d(x) = 40 - x$ and $s(x) = 3x$.',
        answers: ['10', '10.0'],
        hint: '$40 - x = 3x$.',
        solution: '$x = 10$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'If $f(x) = e^{3x}$, what is $f\'\'(0)$?',
        answers: ['9', '9.0'],
        hint: '$f\'\'(x) = 9e^{3x}$.',
        solution: '$9e^0 = 9$.'
      }    ]
  },
  {
    id: 'day101',
    title: 'Day 101',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $f(x) = 5x + 3$, what is $f\'(10)$?',
        answers: ['5', '5.0'],
        hint: 'Slope of line.',
        solution: '$5$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate $\\displaystyle \\lim_{x \\to \\infty} \\frac{9x^2 - 1}{3x^2 + 4}$.',
        answers: ['3', '3.0'],
        hint: 'Divide the numerator and denominator by the largest power of $x$ in the denominator.',
        solution: 'Dividing by $x^2$ gives $$\\lim_{x \\to \\infty} \\frac{9 - 1/x^2}{3 + 4/x^2} = \\frac{9}{3} = 3.$$'
      },
      {
        stage: 'Summit Push',
        prompt: 'Find the average value of $f(x) = 4x$ on $[0, 2]$.',
        answers: ['4', '4.0'],
        hint: '$\\frac{1}{2}[2x^2]_0^2$.',
        solution: '$8/2 = 4$.'
      }    ]
  },
  {
    id: 'day102',
    title: 'Day 102',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'Evaluate $\\sin(0) + \\cos(0)$.',
        answers: ['1', '1.0'],
        hint: '$0 + 1$.',
        solution: '$1$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $C(x) = 200 + 6x$, what is the marginal cost?',
        answers: ['6', '6.0'],
        hint: '$C\'(x) = 6$.',
        solution: '$6$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Find the Gini index for $f(x) = x^2$.',
        answers: ['1/3'],
        hint: '$\\displaystyle 2\\int_0^1 (x - x^2)\\,dx$.',
        solution: '$2(1/6) = 1/3$.'
      }    ]
  },
  {
    id: 'day103',
    title: 'Day 103',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $f(x) = x^2$, what is $f\'(-3)$?',
        answers: ['-6', '-6.0'],
        hint: '$f\'(x) = 2x$.',
        solution: '$-6$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate $\\displaystyle \\int_2^2 (x^5 + 1)\\,dx$.',
        answers: ['0', '0.0', '.0'],
        hint: 'Limits are equal.',
        solution: '$0$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'For $x^2 + y^2 = 25$, what is $\\frac{dy}{dx}$ at $(4, 3)$?',
        answers: ['-4/3'],
        hint: '$y\' = -x/y$.',
        solution: '$-4/3$.'
      }    ]
  },
  {
    id: 'day104',
    title: 'Day 104',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'Evaluate $\\ln(1)$.',
        answers: ['0', '0.0', '.0'],
        hint: '$e^0 = 1$.',
        solution: '$0$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'What is the absolute maximum of $f(x) = -x^2 + 4$ on $[-2, 2]$?',
        answers: ['4', '4.0'],
        hint: 'Vertex at $x = 0$.',
        solution: '$4$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Evaluate $\\displaystyle \\int_0^1 (2x + 3)\\,dx$.',
        answers: ['4', '4.0'],
        hint: '$[x^2 + 3x]_0^1$.',
        solution: '$1 + 3 = 4$.'
      }    ]
  },
  {
    id: 'day105',
    title: 'Day 105',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $R(x) = 15x$ and $C(x) = 5x + 100$, what is the break-even quantity?',
        answers: ['10', '10.0'],
        hint: '$15x = 5x + 100$.',
        solution: '$x = 10$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'A function $f$ satisfies $f(0) = -4$, $f(1) = 2$, $f(2) = -1$, $f(4) = 5$, and has a discontinuity at $x = 3$ (and is continuous elsewhere). Using the IVT, what is the maximum number of roots you can guarantee $f$ has?',
        answers: ['2', '2.0'],
        hint: 'Do not apply the IVT across the discontinuity at $x = 3$.',
        solution: '$f$ is continuous and changes sign on $(0, 1)$ and on $(1, 2)$, guaranteeing $2$ roots. Across $(2, 4)$ there is a discontinuity at $x = 3$, so no root is guaranteed there.'
      },
      {
        stage: 'Summit Push',
        prompt: 'If $f(x) = \\ln(x)$, what is $f\'(1/2)$?',
        answers: ['2', '2.0'],
        hint: '$f\'(x) = 1/x$.',
        solution: '$1/(1/2) = 2$.'
      }    ]
  },
  // =========================
  // WEEK 16
  // =========================
  {
    id: 'day106',
    title: 'Day 106',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'What is $P(0)$ if $C(x) = 100 + 5x$ and $R(x) = 12x$?',
        answers: ['-100', '-100.0'],
        hint: '$P(0) = R(0) - C(0)$.',
        solution: '$-100$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $\\displaystyle F(x) = \\int_0^x (2t + 5)\\,dt$, what is $F\'(2)$?',
        answers: ['9', '9.0'],
        hint: 'FTC Part 1: $F\'(x) = 2x + 5$.',
        solution: '$4 + 5 = 9$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'What is the simple interest on $P = 2000$ at $r = 5\\%$ for $t = 3$ years?',
        answers: ['300', '300.0'],
        hint: '$I = Prt$.',
        solution: '$2000(0.05)(3) = 300$.'
      }    ]
  },
  {
    id: 'day107',
    title: 'Day 107',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'Evaluate $\\displaystyle \\lim_{x \\to 0^+} \\frac{|x|}{x}$.',
        answers: ['1', '1.0'],
        hint: 'For $x > 0$, $|x| = x$.',
        solution: '$1$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'What is $f\'\'(x)$ if $f(x) = 2x^2 + 7x - 1$?',
        answers: ['4', '4.0'],
        hint: '$f\'(x) = 4x + 7$.',
        solution: '$4$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Evaluate $\\displaystyle \\int_1^3 4\\,dx$.',
        answers: ['8', '8.0'],
        hint: '$4(3 - 1)$.',
        solution: '$8$.'
      }    ]
  },
  {
    id: 'day108',
    title: 'Day 108',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $f(x) = x^2$, what is $f(-4)$?',
        answers: ['16', '16.0'],
        hint: '$(-4)^2 = 16$.',
        solution: '$16$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'What is the critical number of $f(x) = x^2 - 12x + 5$?',
        answers: ['6', '6.0'],
        hint: '$2x - 12 = 0$.',
        solution: '$x = 6$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Find the consumer surplus for $d(x) = 12 - x$ when $\\overline{x} = 4$, $\\overline{p} = 8$.',
        answers: ['8', '8.0'],
        hint: '$\\frac{1}{2}(4)(12-8)$.',
        solution: '$8$.'
      }    ]
  },
  {
    id: 'day109',
    title: 'Day 109',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'Evaluate $5^0 + 3^0$.',
        answers: ['2', '2.0'],
        hint: '$1 + 1$.',
        solution: '$2$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $f(x) = \\cos(x)$, what is $f\'(0)$?',
        answers: ['0', '0.0', '.0'],
        hint: '$-\\sin(0)$.',
        solution: '$0$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Find the area between $y = 6$ and $y = 2$ on $[1, 4]$.',
        answers: ['12', '12.0'],
        hint: '$(6 - 2)(4 - 1)$.',
        solution: '$12$.'
      }    ]
  },
  {
    id: 'day110',
    title: 'Day 110',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'If $f(x) = \\frac{1}{x}$, what is $f\'(1)$?',
        answers: ['-1', '-1.0'],
        hint: '$-1/x^2$.',
        solution: '$-1$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate $\\displaystyle \\lim_{x \\to \\infty} \\frac{100}{x}$.',
        answers: ['0', '0.0', '.0'],
        hint: 'Constant over $\\infty$.',
        solution: '$0$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'If $\\displaystyle F(x) = \\int_0^x e^t\\,dt$, what is $F\'(0)$?',
        answers: ['1', '1.0'],
        hint: 'FTC Part 1: $F\'(x) = e^x$.',
        solution: '$F\'(0) = e^0 = 1$.'
      }    ]
  },
  {
    id: 'day111',
    title: 'Day 111',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'What is $\\overline{C}(5)$ if $C(x) = 25 + 3x$?',
        answers: ['8', '8.0'],
        hint: '$\\frac{25 + 15}{5}$.',
        solution: '$8$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'How many discontinuities does $f(x) = \\frac{1}{x^2 - 1}$ have?',
        answers: ['2', '2.0'],
        hint: '$x = \\pm 1$.',
        solution: '$2$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'What is the relative rate of change of $f(x) = e^{7x}$?',
        answers: ['7', '7.0'],
        hint: '$f\'(x)/f(x) = 7e^{7x}/e^{7x}$.',
        solution: '$7$.'
      }    ]
  },
  {
    id: 'day112',
    title: 'Day 112',
    problems: [      {
        stage: 'Warm-Up',
        prompt: 'Evaluate $\\ln(e^{154})$.',
        answers: ['154', '154.0'],
        hint: 'Math 154 finale!',
        solution: '$154$.'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'If $f(x) = x^2 - 2x + 1$, what is its absolute minimum value on $[-5, 5]$?',
        answers: ['0', '0.0', '.0'],
        hint: '$(x-1)^2 \\ge 0$.',
        solution: '$f(1) = 0$.'
      },
      {
        stage: 'Summit Push',
        prompt: 'Evaluate $\\displaystyle \\int_0^2 3x^2\\,dx$.',
        answers: ['8', '8.0'],
        hint: '$[x^3]_0^2$.',
        solution: '$8$.'
      }    ]
  }
];
