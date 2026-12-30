// Math 154 Ascent — Daily Question Bank (questions.js)
// Pre-Calculus Edition — Days 1 to 14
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
        prompt: 'If $f(x) = 2x - 5$, what is $f^{-1}(7)$?',
        answers: ['6', '6.0'],
        hint: 'Finding $f^{-1}(7)$ means finding the value of $x$ such that $f(x) = 7$.',
        solution: 'Set $2x - 5 = 7$. Adding $5$ gives $2x = 12$, so $x = 6$. Thus $f^{-1}(7) = 6$.'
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
  }

  // Copy a day block above, paste it below with a comma, and increment the id/title up to day112!
];
