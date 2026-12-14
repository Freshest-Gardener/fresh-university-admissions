// 324 original parameterised practice items: 54 technique families, 6 variants each.
window.FRESH_BANK075 = [
 {
  "id": "bank075-M1-round-1",
  "module": "M1",
  "technique": "Average speed · relative motion · round trip",
  "text": "A boat travels 40 km upstream and then 40 km downstream. Its speed in still water is 7 km/h and the current is 3 km/h. Find its average speed in km/h over the round trip.",
  "options": [
   "3",
   "40/7",
   "7",
   "20/7",
   "40"
  ],
  "answer": 1,
  "solution": "Total time = 40/(7−3) + 40/(7+3) = 14 h. Divide total distance 80 by this time: 40/7 km/h.",
  "hint": "Average speed is total distance divided by total time.",
  "hint2": "The upstream and downstream times are not equal.",
  "difficulty": "Technique practice",
  "tags": "Average speed · relative motion · round trip"
 },
 {
  "id": "bank075-M1-tank-1",
  "module": "M1",
  "technique": "Combined rates · work · leak",
  "text": "Two pipes would fill a tank separately in 6 and 12 minutes. A drain would empty a full tank in 18 minutes. The tank begins one quarter full. How many minutes are required to fill it with all three open?",
  "options": [
   "27/7",
   "36/7",
   "9/2",
   "27/5",
   "54/7"
  ],
  "answer": 0,
  "solution": "Net rate = 1/6+1/12−1/18=7/36 tank/min. Remaining volume is 3/4 tank; time = (3/4)/(7/36) = 27/7.",
  "hint": "Combine rates, not times.",
  "hint2": "Only three quarters of the tank remains.",
  "difficulty": "Technique practice",
  "tags": "Combined rates · work · leak"
 },
 {
  "id": "bank075-M1-scale-1",
  "module": "M1",
  "technique": "Dimensional scaling · surface area · volume",
  "text": "Two similar solid containers have surface areas in the ratio 9:25. The smaller holds 54 cm³. How many cm³ more does the larger hold?",
  "options": [
   "4",
   "250",
   "96",
   "32",
   "196"
  ],
  "answer": 4,
  "solution": "Linear ratio is 3:5; volume ratio is 27:125. Larger capacity is 250; difference is 196.",
  "hint": "Square-root the surface-area ratio.",
  "hint2": "Cube the linear ratio.",
  "difficulty": "Technique practice",
  "tags": "Dimensional scaling · surface area · volume"
 },
 {
  "id": "bank075-M2-remainders-1",
  "module": "M2",
  "technique": "Modular arithmetic · divisibility · powers",
  "text": "Find the remainder when 2^20 + 3^21 is divided by 5.",
  "options": [
   "0",
   "1",
   "2",
   "3",
   "4"
  ],
  "answer": 4,
  "solution": "Both bases have fourth power congruent to 1 modulo 5. Reduce the exponents to 0 and 1. The sum has remainder 4.",
  "hint": "Find a repeating cycle modulo 5.",
  "hint2": "Reduce the exponents modulo 4.",
  "difficulty": "Technique practice",
  "tags": "Modular arithmetic · divisibility · powers"
 },
 {
  "id": "bank075-M2-valuation-1",
  "module": "M2",
  "technique": "Prime factorisation · factorial · divisibility",
  "text": "What is the largest integer e for which 12^e divides 36! ?",
  "options": [
   "17",
   "16",
   "18",
   "19",
   "15"
  ],
  "answer": 0,
  "solution": "12=2²×3. Count factors of 2 and 3 in the factorial using floor sums. There are 34 factors of 2 and 17 of 3. The smaller of half the first count rounded down and the second is the answer.",
  "hint": "Factor 12 into primes.",
  "hint2": "Count multiples of p, p², p³ and so on.",
  "difficulty": "Technique practice",
  "tags": "Prime factorisation · factorial · divisibility"
 },
 {
  "id": "bank075-M2-telescoping-1",
  "module": "M2",
  "technique": "Exact fractions · telescoping · cancellation",
  "text": "Evaluate the sum 1/(2×3) + 1/(3×4) + … + 1/(5×6).",
  "options": [
   "2/3",
   "1/2",
   "3/10",
   "1/6",
   "1/3"
  ],
  "answer": 4,
  "solution": "1/[j(j+1)]=1/j−1/(j+1). All interior terms cancel, leaving 1/2−1/6=1/3.",
  "hint": "Use partial fractions on each summand.",
  "hint2": "Track the first and final terms.",
  "difficulty": "Technique practice",
  "tags": "Exact fractions · telescoping · cancellation"
 },
 {
  "id": "bank075-M3-mix-1",
  "module": "M3",
  "technique": "Mixtures · weighted ratios · replacement",
  "text": "A container initially contains 7 litres of pure juice. One third of its contents is removed and replaced with water, and then one quarter of the well-mixed contents is removed and replaced with water. How many litres of original juice remain?",
  "options": [
   "7/3",
   "49/12",
   "7/2",
   "21/4",
   "35/12"
  ],
  "answer": 2,
  "solution": "After the first removal 14/3 L remains. The second removal retains three quarters of that, giving 7×2/3×3/4=7/2 L.",
  "hint": "Track original juice, not total liquid.",
  "hint2": "Multiply retained fractions.",
  "difficulty": "Technique practice",
  "tags": "Mixtures · weighted ratios · replacement"
 },
 {
  "id": "bank075-M3-inverse-1",
  "module": "M3",
  "technique": "Inverse proportion · simultaneous constraints",
  "text": "The quantity y varies directly with x² and inversely with z. If x is multiplied by 3/2 and z by 1/2, what factor multiplies y?",
  "options": [
   "9/4",
   "2/9",
   "3",
   "9/2",
   "3/4"
  ],
  "answer": 3,
  "solution": "The ratio is ((3/2)²)/(1/2) = 9/2.",
  "hint": "Use a ratio rather than finding the constant.",
  "hint2": "Remember the square on x.",
  "difficulty": "Technique practice",
  "tags": "Inverse proportion · simultaneous constraints"
 },
 {
  "id": "bank075-M3-share-1",
  "module": "M3",
  "technique": "Ratio · transfer · conservation",
  "text": "A and B share money in the ratio 6:2. A gives B £4, after which they have equal amounts. How much money was shared initially?",
  "options": [
   "32",
   "12",
   "8",
   "17",
   "16"
  ],
  "answer": 4,
  "solution": "Write initial amounts 6t and 2t. Equality after transfer gives (6−2)t=2(6−2), so t=2. Total is 2(6+2)=16.",
  "hint": "A loses exactly what B gains.",
  "hint2": "Use the difference of their starting shares.",
  "difficulty": "Technique practice",
  "tags": "Ratio · transfer · conservation"
 },
 {
  "id": "bank075-M4-symmetric-1",
  "module": "M4",
  "technique": "Symmetric expressions · polynomial identities",
  "text": "Real numbers x and y satisfy x+y=4 and xy=3. Find x⁴+y⁴.",
  "options": [
   "81",
   "256",
   "80",
   "82",
   "100"
  ],
  "answer": 3,
  "solution": "x²+y²=(x+y)²−2xy=10. Squaring and subtracting 2x²y² gives 82.",
  "hint": "First compute x²+y².",
  "hint2": "Square that sum and remove the cross term.",
  "difficulty": "Technique practice",
  "tags": "Symmetric expressions · polynomial identities"
 },
 {
  "id": "bank075-M4-radical-1",
  "module": "M4",
  "technique": "Radical equations · extraneous roots",
  "text": "How many distinct real solutions does √(x+6) = x+4 have?",
  "options": [
   "3",
   "4",
   "0",
   "1",
   "2"
  ],
  "answer": 3,
  "solution": "Let t=x+4≥0. Squaring gives t²−t+(-2)=0. The constant is negative, so the roots have opposite signs; exactly one is admissible.",
  "hint": "The right side must be nonnegative.",
  "hint2": "Square, then check candidates.",
  "difficulty": "Technique practice",
  "tags": "Radical equations · extraneous roots"
 },
 {
  "id": "bank075-M4-absolute-1",
  "module": "M4",
  "technique": "Absolute value · piecewise linear inequalities",
  "text": "Find the length of the set of real x satisfying |x−4|+|x+4|≤14.",
  "options": [
   "22",
   "14",
   "8",
   "6",
   "7"
  ],
  "answer": 1,
  "solution": "Between −4 and 4, the sum is 8; outside, it is 2|x|. Thus |x|≤7, giving length 14.",
  "hint": "Split at the two absolute-value breakpoints.",
  "hint2": "Outside the central interval the sum is 2|x|.",
  "difficulty": "Technique practice",
  "tags": "Absolute value · piecewise linear inequalities"
 },
 {
  "id": "bank075-M5-projection-1",
  "module": "M5",
  "technique": "Vectors · perpendicular projection · distance",
  "text": "Find the squared distance from the point (4,0) to the line y=2x.",
  "options": [
   "64/3",
   "64/5",
   "16",
   "64",
   "16/5"
  ],
  "answer": 1,
  "solution": "The line is 2x−y=0. The squared distance is (2×4)²/(2²+1²)=64/5. Alternatively project onto a normal vector (2,−1).",
  "hint": "Use a normal to the line.",
  "hint2": "Squared distance avoids a square root.",
  "difficulty": "Technique practice",
  "tags": "Vectors · perpendicular projection · distance"
 },
 {
  "id": "bank075-M5-similar-1",
  "module": "M5",
  "technique": "Similar triangles · area ratio · geometry",
  "text": "In triangle ABC, D lies on AB with AD:DB=2:5. The line through D parallel to BC meets AC at E. Find the ratio of area ADE to area DBCE, expressed as a fraction.",
  "options": [
   "2/7",
   "4/25",
   "2/5",
   "4/49",
   "4/45"
  ],
  "answer": 4,
  "solution": "Linear ratio AD/AB=2/7; area fraction of ABC is 4/49. Divide this by the remaining fraction to get 4/45.",
  "hint": "Similarity gives a linear scale factor.",
  "hint2": "Compare the small triangle to the remainder, not the whole.",
  "difficulty": "Technique practice",
  "tags": "Similar triangles · area ratio · geometry"
 },
 {
  "id": "bank075-M5-dot-1",
  "module": "M5",
  "technique": "Vector geometry · dot product · perpendicularity",
  "text": "Vectors u=(4,2) and v=(3,t) are perpendicular. Find |u+v|².",
  "options": [
   "29",
   "49",
   "56",
   "65",
   "36"
  ],
  "answer": 3,
  "solution": "u·v=3×4+2t=0, so t=−12/2. Hence |u+v|²=(4+3)²+(2−12/2)²=65.",
  "hint": "A zero dot product means perpendicular.",
  "hint2": "Use Pythagoras or compute the squared components.",
  "difficulty": "Technique practice",
  "tags": "Vector geometry · dot product · perpendicularity"
 },
 {
  "id": "bank075-M6-merge-1",
  "module": "M6",
  "technique": "Combined mean · weighted average · statistics",
  "text": "A group of 6 students has mean score 12. A second group of 8 students has mean score 18. Removing one student from the combined group leaves mean 13. What was the removed score?",
  "options": [
   "46",
   "48",
   "47",
   "49",
   "45"
  ],
  "answer": 2,
  "solution": "Combined total is 216. The remaining 13 students have total 169. Their difference is 47.",
  "hint": "Convert each mean into a total.",
  "hint2": "Subtract the new total from the old total.",
  "difficulty": "Technique practice",
  "tags": "Combined mean · weighted average · statistics"
 },
 {
  "id": "bank075-M6-variance-1",
  "module": "M6",
  "technique": "Variance · affine transformation · statistics",
  "text": "A dataset has mean 5 and variance 7. Every value x is transformed to y=−3x+9. Find E(y²) for the transformed data.",
  "options": [
   "36",
   "63",
   "99",
   "57",
   "232"
  ],
  "answer": 2,
  "solution": "New mean is −3(5)+9=-6; new variance is 9(7). Since E(y²)=Var(y)+E(y)², the result is 99.",
  "hint": "Variance scales with the square of the multiplier.",
  "hint2": "Use the second-moment identity.",
  "difficulty": "Technique practice",
  "tags": "Variance · affine transformation · statistics"
 },
 {
  "id": "bank075-M6-missing-1",
  "module": "M6",
  "technique": "Mean · variance · missing data",
  "text": "Five values are 1, 3, 6, x, y. Their mean is 6, and x−y=2. Find xy.",
  "options": [
   "99",
   "97",
   "100",
   "101",
   "98"
  ],
  "answer": 0,
  "solution": "x+y=5(6)−(1+3+6)=20. Then 4xy=(x+y)²−(x−y)², giving 99.",
  "hint": "Use the total implied by the mean.",
  "hint2": "Use a difference of squares.",
  "difficulty": "Technique practice",
  "tags": "Mean · variance · missing data"
 },
 {
  "id": "bank075-M7-cond-1",
  "module": "M7",
  "technique": "Conditional probability · combinations · hypergeometric",
  "text": "A bag contains 5 red and 4 blue counters. Three are selected without replacement. Given that at least one is red, find the probability exactly two are red.",
  "options": [
   "1/8",
   "5/9",
   "10/21",
   "1/4",
   "1/2"
  ],
  "answer": 4,
  "solution": "Favourable selections: C(5,2)×4=40. Conditional sample space: C(9,3)−C(4,3)=80. Divide to get 1/2.",
  "hint": "Use unordered selections.",
  "hint2": "Remove the all-blue selections from the denominator.",
  "difficulty": "Advanced practice",
  "tags": "Conditional probability · combinations · hypergeometric"
 },
 {
  "id": "bank075-M7-parity-1",
  "module": "M7",
  "technique": "Conditional probability · combinatorics · parity · complementary counting",
  "text": "Three distinct integers are chosen from 1 to 10. Given that their sum is even, find the probability that all three are even.",
  "options": [
   "1/2",
   "1/6",
   "1/12",
   "1/4",
   "1/8"
  ],
  "answer": 1,
  "solution": "Even sum requires zero or two odd integers. Count C(5,3) all-even triples and 5×C(5,2) with two odds. The ratio is 1/6.",
  "hint": "Classify the parity patterns.",
  "hint2": "Condition on even sum before taking the ratio.",
  "difficulty": "Advanced practice",
  "tags": "Conditional probability · combinatorics · parity · complementary counting"
 },
 {
  "id": "bank075-M7-arrange-1",
  "module": "M7",
  "technique": "Conditional probability · permutations · restrictions · complementary counting",
  "text": "6 distinct books are arranged on a shelf. Given that books A and B are not adjacent, what is the probability that book C is immediately next to A?",
  "options": [
   "1/6",
   "1/5",
   "1/3",
   "1/2",
   "2/5"
  ],
  "answer": 4,
  "solution": "Allowed arrangements: (6−2)(5)!. The C,A adjacent arrangements number 2(5)!, of which 2(4)! have A between B and C. Their difference is 2(6−2)(4)!. Divide by the allowed count to obtain 2/5.",
  "hint": "Treat adjacent books as a block.",
  "hint2": "Subtract the arrangements with A between B and C.",
  "difficulty": "Advanced practice",
  "tags": "Conditional probability · permutations · restrictions · complementary counting"
 },
 {
  "id": "bank075-MM1-reciprocal-1",
  "module": "MM1",
  "technique": "Quartic · reciprocal polynomial · root counting",
  "text": "How many distinct real roots does x⁴−(4)x³+(-10)x²−(4)x+1=0 have?",
  "options": [
   "1",
   "4",
   "0",
   "3",
   "2"
  ],
  "answer": 3,
  "solution": "Let t=x+1/x. The transformed quadratic has roots -2 and 6. Each t outside [−2,2] gives two distinct x; each endpoint gives one, and interior values give none. Total 3.",
  "hint": "Use the reciprocal symmetry.",
  "hint2": "Treat t=2 separately.",
  "difficulty": "Advanced practice",
  "tags": "Quartic · reciprocal polynomial · root counting"
 },
 {
  "id": "bank075-MM1-range-1",
  "module": "MM1",
  "technique": "Rational function · discriminant · maximum",
  "text": "Find the maximum of f(x)=(x²+8x+1)/(x²+1) for real x.",
  "options": [
   "-3",
   "9",
   "4",
   "5",
   "8"
  ],
  "answer": 3,
  "solution": "f(x)=1+8x/(x²+1). Since (x−1)²≥0, 2x/(x²+1)≤1, with equality at x=1. Maximum = 5.",
  "hint": "Separate the constant term.",
  "hint2": "Use (x−1)²≥0.",
  "difficulty": "Advanced practice",
  "tags": "Rational function · discriminant · maximum"
 },
 {
  "id": "bank075-MM1-compose-1",
  "module": "MM1",
  "technique": "Composite functions · inverse · quadratic roots",
  "text": "Let f(x)=x²−4. How many distinct real x satisfy f(f(x))=0?",
  "options": [
   "2",
   "4",
   "3",
   "1",
   "0"
  ],
  "answer": 1,
  "solution": "f(x)=±√4. Hence x²=4±√4. Both values are strictly positive and distinct, giving four roots.",
  "hint": "Solve the outer function first.",
  "hint2": "Check both resulting values for x².",
  "difficulty": "Advanced practice",
  "tags": "Composite functions · inverse · quadratic roots"
 },
 {
  "id": "bank075-MM2-gp-1",
  "module": "MM2",
  "technique": "Geometric progression · simultaneous sums",
  "text": "A geometric progression has positive terms. Its first two terms sum to 15 and its next two terms sum to 60. Find the fifth term.",
  "options": [
   "160",
   "20",
   "80",
   "120",
   "40"
  ],
  "answer": 2,
  "solution": "Ratio of the two sums is r²=4, and positivity gives r=2. First term is 5; fifth is 5×2⁴=80.",
  "hint": "Compare the two sums without expanding them.",
  "hint2": "Positivity fixes the sign of the common ratio.",
  "difficulty": "Advanced practice",
  "tags": "Geometric progression · simultaneous sums"
 },
 {
  "id": "bank075-MM2-ap-1",
  "module": "MM2",
  "technique": "Arithmetic progression · sums · symmetry",
  "text": "An arithmetic progression has sum of its first 5 terms equal to 30 and sum of its first 10 terms equal to 110. Find its 15th term.",
  "options": [
   "30",
   "15",
   "20",
   "28",
   "32"
  ],
  "answer": 0,
  "solution": "The average of first 5 terms is 6; for first 10 it is 11. Their difference equals (5/2)d, so d=2. From a+(5−1)= 6, a=2. Term 15= 30.",
  "hint": "Write each average in terms of a and d.",
  "hint2": "Subtract to eliminate a.",
  "difficulty": "Advanced practice",
  "tags": "Arithmetic progression · sums · symmetry"
 },
 {
  "id": "bank075-MM2-infinite-1",
  "module": "MM2",
  "technique": "Infinite geometric series · even and odd indexed terms",
  "text": "A positive convergent geometric series has total 36 and its even-indexed terms sum to 6. Find its first term.",
  "options": [
   "36/5",
   "36",
   "24/5",
   "144/5",
   "30"
  ],
  "answer": 3,
  "solution": "Even-indexed sum / total = r/(1+r) = 1/6; hence r=1/5. First term is total ×(1−r)=144/5.",
  "hint": "Split the series into odd and even index terms.",
  "hint2": "The even sum is r times the odd sum.",
  "difficulty": "Advanced practice",
  "tags": "Infinite geometric series · even and odd indexed terms"
 },
 {
  "id": "bank075-MM3-chord-1",
  "module": "MM3",
  "technique": "Circle · chord · perpendicular bisector",
  "text": "The circle x²+y²=29 meets the vertical line x=5 at two points. A second chord parallel to this one has twice its length. Find the squared distance of the second chord from the origin.",
  "options": [
   "13",
   "25",
   "9",
   "21",
   "29"
  ],
  "answer": 0,
  "solution": "First half-length is 2; second half-length is 4. Distance squared = 29−16=13.",
  "hint": "Use the right triangle from the centre to the midpoint.",
  "hint2": "Doubling chord length doubles its half-length.",
  "difficulty": "Advanced practice",
  "tags": "Circle · chord · perpendicular bisector"
 },
 {
  "id": "bank075-MM3-tangent-1",
  "module": "MM3",
  "technique": "Circle · tangent · distance to line",
  "text": "The line 3x+4y=c is tangent to the circle (x−4)²+(y−2)²=16. Find the product of the two possible values of c.",
  "options": [
   "400",
   "0",
   "800",
   "1",
   "20"
  ],
  "answer": 1,
  "solution": "Distance from centre (4,2) to line equals radius 4. Thus |3(4)+8−c|=5(4), giving c=20±20. Product is 0.",
  "hint": "Distance from centre to tangent equals radius.",
  "hint2": "Use a difference of squares.",
  "difficulty": "Advanced practice",
  "tags": "Circle · tangent · distance to line"
 },
 {
  "id": "bank075-MM3-intersect-1",
  "module": "MM3",
  "technique": "Parabola · line · intersection separation",
  "text": "The line y=10x−c intersects y=x² at two points whose x-coordinates differ by 6. Find c.",
  "options": [
   "19",
   "16",
   "22",
   "34",
   "25"
  ],
  "answer": 1,
  "solution": "Intersection equation x²−10x+c=0 has roots 5±3. Their product is 16.",
  "hint": "The midpoint of the roots is fixed by their sum.",
  "hint2": "Use the product of the roots.",
  "difficulty": "Advanced practice",
  "tags": "Parabola · line · intersection separation"
 },
 {
  "id": "bank075-MM4-count-1",
  "module": "MM4",
  "technique": "Trigonometric equations · periodicity · root counting",
  "text": "How many distinct solutions of sin(4x)=1/2 lie in 0≤x<2π?",
  "options": [
   "9",
   "16",
   "8",
   "4",
   "7"
  ],
  "answer": 2,
  "solution": "As x runs over [0,2π), 4x runs over 4 complete periods. Each contains two solutions, so the total is 8.",
  "hint": "Change variables to the entire angle.",
  "hint2": "Count solutions in a single period.",
  "difficulty": "Advanced practice",
  "tags": "Trigonometric equations · periodicity · root counting"
 },
 {
  "id": "bank075-MM4-identity-1",
  "module": "MM4",
  "technique": "Trigonometric identities · exact values · double angle",
  "text": "If sin θ+cos θ=5/4 and θ is real, find sin 2θ.",
  "options": [
   "9/16",
   "5/4",
   "25/16",
   "1/2",
   "16/25"
  ],
  "answer": 0,
  "solution": "Square the given equation: sin²θ+cos²θ+2sinθcosθ=1+sin2θ. Subtract 1 to get 9/16.",
  "hint": "Square the sum.",
  "hint2": "Recognise the double-angle identity.",
  "difficulty": "Advanced practice",
  "tags": "Trigonometric identities · exact values · double angle"
 },
 {
  "id": "bank075-MM4-range-1",
  "module": "MM4",
  "technique": "Trigonometric optimisation · amplitude · double angle",
  "text": "Find the maximum of 4sin²x+8cos²x+6sin x cos x for real x.",
  "options": [
   "6+√5",
   "6+5",
   "6+√13",
   "4+√13",
   "8+√13"
  ],
  "answer": 2,
  "solution": "Use double-angle identities to obtain 6+2cos2x+3sin2x. The sinusoidal amplitude is √(2²+3²)=√13, attained for a suitable angle.",
  "hint": "Rewrite using cos2x and sin2x.",
  "hint2": "The maximum of A cos t+B sin t is √(A²+B²).",
  "difficulty": "Advanced practice",
  "tags": "Trigonometric optimisation · amplitude · double angle"
 },
 {
  "id": "bank075-MM5-exp-1",
  "module": "MM5",
  "technique": "Exponential equations · substitution · product of roots",
  "text": "Let x and y be the two real solutions of 4^t−(48)2^t+512=0. Find x+y.",
  "options": [
   "8",
   "9",
   "10",
   "5",
   "4"
  ],
  "answer": 1,
  "solution": "Put u=2^t>0. The quadratic roots are 16 and 32. Thus t=4 or 5; their sum is 9.",
  "hint": "Substitute u=2^t.",
  "hint2": "Use the product or factor the quadratic.",
  "difficulty": "Advanced practice",
  "tags": "Exponential equations · substitution · product of roots"
 },
 {
  "id": "bank075-MM5-logs-1",
  "module": "MM5",
  "technique": "Logarithms · domain restrictions · quadratic",
  "text": "Solve log₂(x−1)+log₂(x+1)=log₂(15).",
  "options": [
   "4",
   "3",
   "16",
   "5",
   "-4"
  ],
  "answer": 0,
  "solution": "Domain x>1. Combine logarithms to obtain x²−1=15. Candidates ±4; only the positive candidate is in the domain.",
  "hint": "Find the common logarithm domain first.",
  "hint2": "Combine the logarithms before solving.",
  "difficulty": "Advanced practice",
  "tags": "Logarithms · domain restrictions · quadratic"
 },
 {
  "id": "bank075-MM5-bases-1",
  "module": "MM5",
  "technique": "Change of base · logarithmic identities",
  "text": "If log₂ a=4 and logₐ b=5, find log_b(8a).",
  "options": [
   "7/5",
   "20/7",
   "3/20",
   "4/5",
   "7/20"
  ],
  "answer": 4,
  "solution": "log₂ b=4(5); log₂(8a)=3+4. Change base gives 7/20.",
  "hint": "Convert both logarithms to base 2.",
  "hint2": "Use log of a product.",
  "difficulty": "Advanced practice",
  "tags": "Change of base · logarithmic identities"
 },
 {
  "id": "bank075-MM6-stationary-1",
  "module": "MM6",
  "technique": "Differentiation · cubic · stationary values",
  "text": "For f(x)=x³−48x, find the difference between the local maximum and local minimum values.",
  "options": [
   "257",
   "64",
   "256",
   "8",
   "128"
  ],
  "answer": 2,
  "solution": "f′(x)=3(x²−16), zero at ±4. The local maximum at −4 is 128; the local minimum at 4 is −128. Difference = 256.",
  "hint": "Find both stationary points.",
  "hint2": "The question asks for y-values, not x-values.",
  "difficulty": "Advanced practice",
  "tags": "Differentiation · cubic · stationary values"
 },
 {
  "id": "bank075-MM6-tangent-1",
  "module": "MM6",
  "technique": "Differentiation · tangents · parameter equations",
  "text": "How many distinct tangents to y=x³−12x² pass through (0,-64)?",
  "options": [
   "3",
   "4",
   "1",
   "2",
   "0"
  ],
  "answer": 2,
  "solution": "The tangent intercept at a is g(a)=−2a³+12a². Its derivative is −6a(a−4), so g has local minimum 0 at a=0 and local maximum 64 at a=4. Comparing -64 with these extrema gives 1 distinct contact points. A cubic cannot have one tangent touching at two distinct points, since that would require two double roots.",
  "hint": "Express the tangent intercept using f(a)−af′(a).",
  "hint2": "Count distinct roots, not multiplicities.",
  "difficulty": "Advanced practice",
  "tags": "Differentiation · tangents · parameter equations"
 },
 {
  "id": "bank075-MM6-optim-1",
  "module": "MM6",
  "technique": "Optimisation · derivative · constrained area",
  "text": "A rectangle has two vertices on the x-axis and two on y=25−x² above the axis. Its sides are parallel to the axes. If the area is maximal, what is the square of its width?",
  "options": [
   "50/3",
   "100/3",
   "100",
   "25/3",
   "25"
  ],
  "answer": 1,
  "solution": "Let half-width be t>0. Area A=2t(25−t²). Derivative 225−6t²=0, so t²=25/3. Width squared = 4t²=100/3. The endpoint areas vanish and the stationary value is a maximum.",
  "hint": "Symmetry gives the two top corners at ±t.",
  "hint2": "Differentiate the area, not the perimeter.",
  "difficulty": "Advanced practice",
  "tags": "Optimisation · derivative · constrained area"
 },
 {
  "id": "bank075-MM7-area-1",
  "module": "MM7",
  "technique": "Definite integration · area between curves",
  "text": "Find the area enclosed by y=x² and y=4x.",
  "options": [
   "8/3",
   "64/3",
   "32",
   "16/3",
   "32/3"
  ],
  "answer": 4,
  "solution": "Intersections are x=0 and x=4; line lies above parabola between them. Integrate 4x−x² from 0 to 4, obtaining 4³/2−4³/3=32/3.",
  "hint": "Find intersection limits first.",
  "hint2": "Subtract lower function from upper.",
  "difficulty": "Advanced practice",
  "tags": "Definite integration · area between curves"
 },
 {
  "id": "bank075-MM7-symmetry-1",
  "module": "MM7",
  "technique": "Integration · odd and even functions · symmetry",
  "text": "Evaluate ∫ from −4 to 4 of (3x⁴−2x³+1) dx.",
  "options": [
   "6164/5",
   "7464/5",
   "6184/5",
   "6144/5",
   "3092/5"
  ],
  "answer": 2,
  "solution": "The odd term integrates to zero over symmetric limits. The even terms give 2[3x⁵/5+x] from 0 to 4, equal to 6184/5.",
  "hint": "Separate the odd and even terms.",
  "hint2": "Double the even integral on the positive half.",
  "difficulty": "Advanced practice",
  "tags": "Integration · odd and even functions · symmetry"
 },
 {
  "id": "bank075-MM7-signed-1",
  "module": "MM7",
  "technique": "Absolute area · signed integral · zero crossings",
  "text": "Find the total area between y=x²−16 and the x-axis from x=0 to x=8.",
  "options": [
   "256/3",
   "128",
   "512/3",
   "64",
   "128/3"
  ],
  "answer": 1,
  "solution": "Split at x=4. The first area is ∫(16−x²) = 24³/3. The second is ∫(x²−16) from 4 to 8 = 44³/3. Total is 128.",
  "hint": "The curve changes sign at x=4.",
  "hint2": "Integrate the absolute value in two pieces.",
  "difficulty": "Advanced practice",
  "tags": "Absolute area · signed integral · zero crossings"
 },
 {
  "id": "bank075-MM8-absgraph-1",
  "module": "MM8",
  "technique": "Absolute value graph · intersections · root counting",
  "text": "How many distinct real solutions does |x²−16|=15 have?",
  "options": [
   "3",
   "2",
   "0",
   "1",
   "4"
  ],
  "answer": 4,
  "solution": "Solve x²=16+15 or x²=16−15. Negative values give no real roots, zero gives one, positive gives two; if the two values coincide count only once. Total 4.",
  "hint": "Split into positive and negative cases.",
  "hint2": "Zero gives only one distinct square root.",
  "difficulty": "Advanced practice",
  "tags": "Absolute value graph · intersections · root counting"
 },
 {
  "id": "bank075-MM8-shift-1",
  "module": "MM8",
  "technique": "Graph transformations · horizontal scale · area",
  "text": "The graph y=f(x) encloses area 4 with the x-axis on [1,4], and f(x)≥0 on that interval. Find the area enclosed by y=3f(2x−1) on the corresponding transformed interval.",
  "options": [
   "24",
   "6",
   "2",
   "8/3",
   "12"
  ],
  "answer": 1,
  "solution": "Horizontal scale is 1/2 and vertical scale is 3. Area scales by 3/2, so area = 6.",
  "hint": "Determine the horizontal scale from the argument.",
  "hint2": "Multiply the horizontal and vertical factors.",
  "difficulty": "Advanced practice",
  "tags": "Graph transformations · horizontal scale · area"
 },
 {
  "id": "bank075-MM8-piecewise-1",
  "module": "MM8",
  "technique": "Piecewise graphs · modulus · intersection count",
  "text": "How many distinct real solutions of |x−4|=|2x+4| are there?",
  "options": [
   "1",
   "2",
   "4",
   "0",
   "3"
  ],
  "answer": 1,
  "solution": "Square both sides (equivalent for nonnegative quantities). Factor the difference of squares: (−x−8)(3x)=0. Thus x=0 or x=−8, distinct.",
  "hint": "Both sides are nonnegative, so squaring is reversible.",
  "hint2": "Factor as a difference of squares.",
  "difficulty": "Advanced practice",
  "tags": "Piecewise graphs · modulus · intersection count"
 },
 {
  "id": "bank075-Arg-threshold-1",
  "module": "Arg",
  "technique": "Necessary and sufficient conditions · implication · inequality",
  "text": "For real x, let P be x²>16 and Q be |x|>4. Which description of P as a condition for Q is correct?",
  "options": [
   "Necessary and sufficient",
   "The two conditions are both impossible",
   "Sufficient but not necessary",
   "Necessary but not sufficient",
   "Neither necessary nor sufficient"
  ],
  "answer": 0,
  "solution": "P is equivalent to |x|>4. Compare the nested intervals with Q: |x|>4. The thresholds are equal, giving equivalence.",
  "hint": "Translate x² into an absolute-value condition.",
  "hint2": "Test both directions separately.",
  "difficulty": "Technique practice",
  "tags": "Necessary and sufficient conditions · implication · inequality"
 },
 {
  "id": "bank075-Arg-negation-1",
  "module": "Arg",
  "technique": "Quantifiers · negation · logic",
  "text": "Which statement is the logical negation of “For every real x>4, there exists a real y such that y²<x” ?",
  "options": [
   "There exists x≤4 such that every real y satisfies y²≥x.",
   "There exists x>4 such that every real y satisfies y²>x.",
   "There exists x>4 and a real y with y²≥x.",
   "There exists x>4 such that every real y satisfies y²≥x.",
   "For every x>4, every real y satisfies y²≥x."
  ],
  "answer": 3,
  "solution": "Negation swaps universal and existential quantifiers, preserves their domains, and replaces the strict inequality by its complement.",
  "hint": "Negate the outer quantifier first.",
  "hint2": "Then negate the inner existential and the inequality.",
  "difficulty": "Technique practice",
  "tags": "Quantifiers · negation · logic"
 },
 {
  "id": "bank075-Arg-contra-1",
  "module": "Arg",
  "technique": "Contrapositive · converse · implication",
  "text": "Which implication is the contrapositive of “If an integer n is divisible by 4, then n is divisible by 2” ?",
  "options": [
   "If n is divisible by 2, then n is divisible by 4.",
   "If n is not divisible by 4, then n is not divisible by 2.",
   "If n is not divisible by 2, then n is divisible by 4.",
   "If n is divisible by 4, then n is not divisible by 2.",
   "If n is not divisible by 2, then n is not divisible by 4."
  ],
  "answer": 4,
  "solution": "The contrapositive of P⇒Q is ¬Q⇒¬P. It is logically equivalent to the original implication.",
  "hint": "Reverse the order and negate both propositions.",
  "hint2": "Do not confuse the contrapositive with the converse.",
  "difficulty": "Technique practice",
  "tags": "Contrapositive · converse · implication"
 },
 {
  "id": "bank075-Prf-bound-1",
  "module": "Prf",
  "technique": "Proof · completing the square · sharp inequality",
  "text": "Find the largest real constant c such that x²−8x+21≥c for all real x.",
  "options": [
   "6",
   "4",
   "9",
   "5",
   "21"
  ],
  "answer": 3,
  "solution": "Complete the square: (x−4)²+5. The square is nonnegative and vanishes at x=4, so 5 is both a valid and sharp bound.",
  "hint": "Complete the square.",
  "hint2": "A sharp bound must be attained.",
  "difficulty": "Technique practice",
  "tags": "Proof · completing the square · sharp inequality"
 },
 {
  "id": "bank075-Prf-divisible-1",
  "module": "Prf",
  "technique": "Proof by divisibility · consecutive integers · modular arithmetic",
  "text": "What is the greatest positive integer that divides (m+4)³−(m+4) for every integer m?",
  "options": [
   "2",
   "24",
   "12",
   "6",
   "3"
  ],
  "answer": 3,
  "solution": "Put t=m+4. Then t³−t=(t−1)t(t+1), a product of three consecutive integers. One is divisible by 3 and at least one by 2, so 6 divides it. Taking t=2 gives exactly 6, proving maximality.",
  "hint": "Factor the expression into consecutive factors.",
  "hint2": "Find one value that rules out larger common divisors.",
  "difficulty": "Technique practice",
  "tags": "Proof by divisibility · consecutive integers · modular arithmetic"
 },
 {
  "id": "bank075-Prf-amgm-1",
  "module": "Prf",
  "technique": "Proof · AM-GM · equality condition",
  "text": "For positive x, which argument correctly proves x+16/x≥8?",
  "options": [
   "Since x>0, assume x≥4.",
   "Use x²−16≥0 for every x>0.",
   "Check x=4 and conclude the inequality holds for all x.",
   "Use (x−4)²≥0 and divide by x>0.",
   "Use (x+4)²≥0 and divide by x>0."
  ],
  "answer": 3,
  "solution": "(x−4)²≥0 expands to x²−8x+16≥0. Divide by positive x and rearrange. Equality holds at x=4.",
  "hint": "Try a perfect square.",
  "hint2": "Division by a positive quantity preserves the inequality.",
  "difficulty": "Technique practice",
  "tags": "Proof · AM-GM · equality condition"
 },
 {
  "id": "bank075-Err-cancel-1",
  "module": "Err",
  "technique": "Invalid proof · division by zero · domain restrictions",
  "text": "A student solves (x−4)(x+5)=0 by dividing by x−4, and concludes x=−5 is the only root. What is the error?",
  "options": [
   "Dividing by any expression always reverses the equality.",
   "The zero-product rule applies only to positive factors.",
   "Both factors must be zero simultaneously.",
   "Division assumes x≠4, discarding a valid root.",
   "The remaining linear equation has no solutions."
  ],
  "answer": 3,
  "solution": "At x=4 the original product is zero but the divisor vanishes. The zero-product rule gives both x=4 and x=−5.",
  "hint": "Check when the divisor is zero.",
  "hint2": "Substitute the discarded value into the original equation.",
  "difficulty": "Technique practice",
  "tags": "Invalid proof · division by zero · domain restrictions"
 },
 {
  "id": "bank075-Err-sqrt-1",
  "module": "Err",
  "technique": "Invalid reasoning · square roots · counterexample",
  "text": "A proof claims √((x−4)²)=x−4 for all real x. Which statement identifies the precise problem?",
  "options": [
   "The equality fails only at x=4.",
   "Squaring a real number always preserves its sign.",
   "The equality fails for x<4; the square root equals |x−4|.",
   "The equality is valid only for x<4.",
   "The square root is undefined for all negative x."
  ],
  "answer": 2,
  "solution": "The principal square root is nonnegative. If x<4, x−4<0 while √((x−4)²)=4−x>0. The claim is valid only for x≥4.",
  "hint": "A principal square root cannot be negative.",
  "hint2": "Find when x−4 is negative.",
  "difficulty": "Technique practice",
  "tags": "Invalid reasoning · square roots · counterexample"
 },
 {
  "id": "bank075-Err-converse-1",
  "module": "Err",
  "technique": "Invalid reasoning · converse · counterexamples",
  "text": "A student argues: if an integer is divisible by 4, it is even. Since 6 is even, it is divisible by 4. Which explanation is correct?",
  "options": [
   "The original implication is false.",
   "The converse of a true implication need not be true.",
   "The contrapositive of every true statement is false.",
   "Every even integer is divisible by every even integer.",
   "The conclusion follows by definition of an even integer."
  ],
  "answer": 1,
  "solution": "The original implication is true, but 6 is not divisible by 4 because 4≥4 and the remainder is 2. This is a counterexample to the converse.",
  "hint": "Identify which implication was used backwards.",
  "hint2": "Test the proposed number by division.",
  "difficulty": "Technique practice",
  "tags": "Invalid reasoning · converse · counterexamples"
 },
 {
  "id": "bank075-M1-round-2",
  "module": "M1",
  "technique": "Average speed · relative motion · round trip",
  "text": "A boat travels 65 km upstream and then 65 km downstream. Its speed in still water is 9 km/h and the current is 4 km/h. Find its average speed in km/h over the round trip.",
  "options": [
   "65/18",
   "65/9",
   "65",
   "9",
   "4"
  ],
  "answer": 1,
  "solution": "Total time = 65/(9−4) + 65/(9+4) = 18 h. Divide total distance 130 by this time: 65/9 km/h.",
  "hint": "Average speed is total distance divided by total time.",
  "hint2": "The upstream and downstream times are not equal.",
  "difficulty": "Technique practice",
  "tags": "Average speed · relative motion · round trip"
 },
 {
  "id": "bank075-M1-tank-2",
  "module": "M1",
  "technique": "Combined rates · work · leak",
  "text": "Two pipes would fill a tank separately in 7 and 14 minutes. A drain would empty a full tank in 21 minutes. The tank begins one quarter full. How many minutes are required to fill it with all three open?",
  "options": [
   "6",
   "21/4",
   "9/2",
   "63/10",
   "9"
  ],
  "answer": 2,
  "solution": "Net rate = 1/7+1/14−1/21=7/42 tank/min. Remaining volume is 3/4 tank; time = (3/4)/(7/42) = 9/2.",
  "hint": "Combine rates, not times.",
  "hint2": "Only three quarters of the tank remains.",
  "difficulty": "Technique practice",
  "tags": "Combined rates · work · leak"
 },
 {
  "id": "bank075-M1-scale-2",
  "module": "M1",
  "technique": "Dimensional scaling · surface area · volume",
  "text": "Two similar solid containers have surface areas in the ratio 16:36. The smaller holds 128 cm³. How many cm³ more does the larger hold?",
  "options": [
   "40",
   "4",
   "432",
   "304",
   "160"
  ],
  "answer": 3,
  "solution": "Linear ratio is 4:6; volume ratio is 64:216. Larger capacity is 432; difference is 304.",
  "hint": "Square-root the surface-area ratio.",
  "hint2": "Cube the linear ratio.",
  "difficulty": "Technique practice",
  "tags": "Dimensional scaling · surface area · volume"
 },
 {
  "id": "bank075-M2-remainders-2",
  "module": "M2",
  "technique": "Modular arithmetic · divisibility · powers",
  "text": "Find the remainder when 2^29 + 3^30 is divided by 5.",
  "options": [
   "0",
   "1",
   "2",
   "3",
   "4"
  ],
  "answer": 1,
  "solution": "Both bases have fourth power congruent to 1 modulo 5. Reduce the exponents to 1 and 2. The sum has remainder 1.",
  "hint": "Find a repeating cycle modulo 5.",
  "hint2": "Reduce the exponents modulo 4.",
  "difficulty": "Technique practice",
  "tags": "Modular arithmetic · divisibility · powers"
 },
 {
  "id": "bank075-M2-valuation-2",
  "module": "M2",
  "technique": "Prime factorisation · factorial · divisibility",
  "text": "What is the largest integer e for which 12^e divides 42! ?",
  "options": [
   "21",
   "17",
   "18",
   "20",
   "19"
  ],
  "answer": 4,
  "solution": "12=2²×3. Count factors of 2 and 3 in the factorial using floor sums. There are 39 factors of 2 and 19 of 3. The smaller of half the first count rounded down and the second is the answer.",
  "hint": "Factor 12 into primes.",
  "hint2": "Count multiples of p, p², p³ and so on.",
  "difficulty": "Technique practice",
  "tags": "Prime factorisation · factorial · divisibility"
 },
 {
  "id": "bank075-M2-telescoping-2",
  "module": "M2",
  "technique": "Exact fractions · telescoping · cancellation",
  "text": "Evaluate the sum 1/(2×3) + 1/(3×4) + … + 1/(6×7).",
  "options": [
   "1/3",
   "1/7",
   "5/14",
   "1/2",
   "9/14"
  ],
  "answer": 2,
  "solution": "1/[j(j+1)]=1/j−1/(j+1). All interior terms cancel, leaving 1/2−1/7=5/14.",
  "hint": "Use partial fractions on each summand.",
  "hint2": "Track the first and final terms.",
  "difficulty": "Technique practice",
  "tags": "Exact fractions · telescoping · cancellation"
 },
 {
  "id": "bank075-M3-mix-2",
  "module": "M3",
  "technique": "Mixtures · weighted ratios · replacement",
  "text": "A container initially contains 8 litres of pure juice. One third of its contents is removed and replaced with water, and then one quarter of the well-mixed contents is removed and replaced with water. How many litres of original juice remain?",
  "options": [
   "14/3",
   "6",
   "8/3",
   "4",
   "10/3"
  ],
  "answer": 3,
  "solution": "After the first removal 16/3 L remains. The second removal retains three quarters of that, giving 8×2/3×3/4=4 L.",
  "hint": "Track original juice, not total liquid.",
  "hint2": "Multiply retained fractions.",
  "difficulty": "Technique practice",
  "tags": "Mixtures · weighted ratios · replacement"
 },
 {
  "id": "bank075-M3-inverse-2",
  "module": "M3",
  "technique": "Inverse proportion · simultaneous constraints",
  "text": "The quantity y varies directly with x² and inversely with z. If x is multiplied by 4/3 and z by 2/3, what factor multiplies y?",
  "options": [
   "8/9",
   "2",
   "8/3",
   "3/8",
   "16/9"
  ],
  "answer": 2,
  "solution": "The ratio is ((4/3)²)/(2/3) = 8/3.",
  "hint": "Use a ratio rather than finding the constant.",
  "hint2": "Remember the square on x.",
  "difficulty": "Technique practice",
  "tags": "Inverse proportion · simultaneous constraints"
 },
 {
  "id": "bank075-M3-share-2",
  "module": "M3",
  "technique": "Ratio · transfer · conservation",
  "text": "A and B share money in the ratio 7:2. A gives B £5, after which they have equal amounts. How much money was shared initially?",
  "options": [
   "14",
   "36",
   "10",
   "9",
   "18"
  ],
  "answer": 4,
  "solution": "Write initial amounts 7t and 2t. Equality after transfer gives (7−2)t=2(7−2), so t=2. Total is 2(7+2)=18.",
  "hint": "A loses exactly what B gains.",
  "hint2": "Use the difference of their starting shares.",
  "difficulty": "Technique practice",
  "tags": "Ratio · transfer · conservation"
 },
 {
  "id": "bank075-M4-symmetric-2",
  "module": "M4",
  "technique": "Symmetric expressions · polynomial identities",
  "text": "Real numbers x and y satisfy x+y=5 and xy=4. Find x⁴+y⁴.",
  "options": [
   "256",
   "625",
   "289",
   "257",
   "255"
  ],
  "answer": 3,
  "solution": "x²+y²=(x+y)²−2xy=17. Squaring and subtracting 2x²y² gives 257.",
  "hint": "First compute x²+y².",
  "hint2": "Square that sum and remove the cross term.",
  "difficulty": "Technique practice",
  "tags": "Symmetric expressions · polynomial identities"
 },
 {
  "id": "bank075-M4-radical-2",
  "module": "M4",
  "technique": "Radical equations · extraneous roots",
  "text": "How many distinct real solutions does √(x+5) = x+5 have?",
  "options": [
   "0",
   "2",
   "3",
   "4",
   "1"
  ],
  "answer": 1,
  "solution": "Let t=x+5≥0. Squaring gives t²−t+(0)=0. The roots are 0 and 1, both admissible.",
  "hint": "The right side must be nonnegative.",
  "hint2": "Square, then check candidates.",
  "difficulty": "Technique practice",
  "tags": "Radical equations · extraneous roots"
 },
 {
  "id": "bank075-M4-absolute-2",
  "module": "M4",
  "technique": "Absolute value · piecewise linear inequalities",
  "text": "Find the length of the set of real x satisfying |x−5|+|x+5|≤17.",
  "options": [
   "17/2",
   "10",
   "27",
   "17",
   "7"
  ],
  "answer": 3,
  "solution": "Between −5 and 5, the sum is 10; outside, it is 2|x|. Thus |x|≤17/2, giving length 17.",
  "hint": "Split at the two absolute-value breakpoints.",
  "hint2": "Outside the central interval the sum is 2|x|.",
  "difficulty": "Technique practice",
  "tags": "Absolute value · piecewise linear inequalities"
 },
 {
  "id": "bank075-M5-projection-2",
  "module": "M5",
  "technique": "Vectors · perpendicular projection · distance",
  "text": "Find the squared distance from the point (5,0) to the line y=2x.",
  "options": [
   "5",
   "25",
   "100",
   "20",
   "100/3"
  ],
  "answer": 3,
  "solution": "The line is 2x−y=0. The squared distance is (2×5)²/(2²+1²)=20. Alternatively project onto a normal vector (2,−1).",
  "hint": "Use a normal to the line.",
  "hint2": "Squared distance avoids a square root.",
  "difficulty": "Technique practice",
  "tags": "Vectors · perpendicular projection · distance"
 },
 {
  "id": "bank075-M5-similar-2",
  "module": "M5",
  "technique": "Similar triangles · area ratio · geometry",
  "text": "In triangle ABC, D lies on AB with AD:DB=2:6. The line through D parallel to BC meets AC at E. Find the ratio of area ADE to area DBCE, expressed as a fraction.",
  "options": [
   "1/9",
   "1/3",
   "1/16",
   "1/15",
   "1/4"
  ],
  "answer": 3,
  "solution": "Linear ratio AD/AB=2/8; area fraction of ABC is 4/64. Divide this by the remaining fraction to get 1/15.",
  "hint": "Similarity gives a linear scale factor.",
  "hint2": "Compare the small triangle to the remainder, not the whole.",
  "difficulty": "Technique practice",
  "tags": "Similar triangles · area ratio · geometry"
 },
 {
  "id": "bank075-M5-dot-2",
  "module": "M5",
  "technique": "Vector geometry · dot product · perpendicularity",
  "text": "Vectors u=(5,2) and v=(3,t) are perpendicular. Find |u+v|².",
  "options": [
   "38",
   "341/4",
   "64",
   "225/4",
   "377/4"
  ],
  "answer": 4,
  "solution": "u·v=3×5+2t=0, so t=−15/2. Hence |u+v|²=(5+3)²+(2−15/2)²=377/4.",
  "hint": "A zero dot product means perpendicular.",
  "hint2": "Use Pythagoras or compute the squared components.",
  "difficulty": "Technique practice",
  "tags": "Vector geometry · dot product · perpendicularity"
 },
 {
  "id": "bank075-M6-merge-2",
  "module": "M6",
  "technique": "Combined mean · weighted average · statistics",
  "text": "A group of 7 students has mean score 14. A second group of 9 students has mean score 21. Removing one student from the combined group leaves mean 15. What was the removed score?",
  "options": [
   "60",
   "64",
   "61",
   "63",
   "62"
  ],
  "answer": 4,
  "solution": "Combined total is 287. The remaining 15 students have total 225. Their difference is 62.",
  "hint": "Convert each mean into a total.",
  "hint2": "Subtract the new total from the old total.",
  "difficulty": "Technique practice",
  "tags": "Combined mean · weighted average · statistics"
 },
 {
  "id": "bank075-M6-variance-2",
  "module": "M6",
  "technique": "Variance · affine transformation · statistics",
  "text": "A dataset has mean 6 and variance 8. Every value x is transformed to y=−3x+10. Find E(y²) for the transformed data.",
  "options": [
   "64",
   "88",
   "72",
   "332",
   "136"
  ],
  "answer": 4,
  "solution": "New mean is −3(6)+10=-8; new variance is 9(8). Since E(y²)=Var(y)+E(y)², the result is 136.",
  "hint": "Variance scales with the square of the multiplier.",
  "hint2": "Use the second-moment identity.",
  "difficulty": "Technique practice",
  "tags": "Variance · affine transformation · statistics"
 },
 {
  "id": "bank075-M6-missing-2",
  "module": "M6",
  "technique": "Mean · variance · missing data",
  "text": "Five values are 1, 3, 7, x, y. Their mean is 7, and x−y=2. Find xy.",
  "options": [
   "145",
   "143",
   "141",
   "144",
   "142"
  ],
  "answer": 1,
  "solution": "x+y=5(7)−(1+3+7)=24. Then 4xy=(x+y)²−(x−y)², giving 143.",
  "hint": "Use the total implied by the mean.",
  "hint2": "Use a difference of squares.",
  "difficulty": "Technique practice",
  "tags": "Mean · variance · missing data"
 },
 {
  "id": "bank075-M7-cond-2",
  "module": "M7",
  "technique": "Conditional probability · combinations · hypergeometric",
  "text": "A bag contains 6 red and 5 blue counters. Three are selected without replacement. Given that at least one is red, find the probability exactly two are red.",
  "options": [
   "15/31",
   "4/31",
   "5/11",
   "6/11",
   "6/31"
  ],
  "answer": 0,
  "solution": "Favourable selections: C(6,2)×5=75. Conditional sample space: C(11,3)−C(5,3)=155. Divide to get 15/31.",
  "hint": "Use unordered selections.",
  "hint2": "Remove the all-blue selections from the denominator.",
  "difficulty": "Advanced practice",
  "tags": "Conditional probability · combinations · hypergeometric"
 },
 {
  "id": "bank075-M7-parity-2",
  "module": "M7",
  "technique": "Conditional probability · combinatorics · parity · complementary counting",
  "text": "Three distinct integers are chosen from 1 to 12. Given that their sum is even, find the probability that all three are even.",
  "options": [
   "1/11",
   "1/4",
   "1/2",
   "1/8",
   "2/11"
  ],
  "answer": 4,
  "solution": "Even sum requires zero or two odd integers. Count C(6,3) all-even triples and 6×C(6,2) with two odds. The ratio is 2/11.",
  "hint": "Classify the parity patterns.",
  "hint2": "Condition on even sum before taking the ratio.",
  "difficulty": "Advanced practice",
  "tags": "Conditional probability · combinatorics · parity · complementary counting"
 },
 {
  "id": "bank075-M7-arrange-2",
  "module": "M7",
  "technique": "Conditional probability · permutations · restrictions · complementary counting",
  "text": "7 distinct books are arranged on a shelf. Given that books A and B are not adjacent, what is the probability that book C is immediately next to A?",
  "options": [
   "2/5",
   "1/3",
   "1/7",
   "1/6",
   "2/7"
  ],
  "answer": 1,
  "solution": "Allowed arrangements: (7−2)(6)!. The C,A adjacent arrangements number 2(6)!, of which 2(5)! have A between B and C. Their difference is 2(7−2)(5)!. Divide by the allowed count to obtain 2/6.",
  "hint": "Treat adjacent books as a block.",
  "hint2": "Subtract the arrangements with A between B and C.",
  "difficulty": "Advanced practice",
  "tags": "Conditional probability · permutations · restrictions · complementary counting"
 },
 {
  "id": "bank075-MM1-reciprocal-2",
  "module": "MM1",
  "technique": "Quartic · reciprocal polynomial · root counting",
  "text": "How many distinct real roots does x⁴−(6)x³+(-5)x²−(6)x+1=0 have?",
  "options": [
   "3",
   "1",
   "4",
   "2",
   "0"
  ],
  "answer": 3,
  "solution": "Let t=x+1/x. The transformed quadratic has roots -1 and 7. Each t outside [−2,2] gives two distinct x; each endpoint gives one, and interior values give none. Total 2.",
  "hint": "Use the reciprocal symmetry.",
  "hint2": "Treat t=2 separately.",
  "difficulty": "Advanced practice",
  "tags": "Quartic · reciprocal polynomial · root counting"
 },
 {
  "id": "bank075-MM1-range-2",
  "module": "MM1",
  "technique": "Rational function · discriminant · maximum",
  "text": "Find the maximum of f(x)=(x²+10x+1)/(x²+1) for real x.",
  "options": [
   "10",
   "6",
   "-4",
   "5",
   "11"
  ],
  "answer": 1,
  "solution": "f(x)=1+10x/(x²+1). Since (x−1)²≥0, 2x/(x²+1)≤1, with equality at x=1. Maximum = 6.",
  "hint": "Separate the constant term.",
  "hint2": "Use (x−1)²≥0.",
  "difficulty": "Advanced practice",
  "tags": "Rational function · discriminant · maximum"
 },
 {
  "id": "bank075-MM1-compose-2",
  "module": "MM1",
  "technique": "Composite functions · inverse · quadratic roots",
  "text": "Let f(x)=x²−5. How many distinct real x satisfy f(f(x))=0?",
  "options": [
   "3",
   "2",
   "0",
   "4",
   "1"
  ],
  "answer": 3,
  "solution": "f(x)=±√5. Hence x²=5±√5. Both values are strictly positive and distinct, giving four roots.",
  "hint": "Solve the outer function first.",
  "hint2": "Check both resulting values for x².",
  "difficulty": "Advanced practice",
  "tags": "Composite functions · inverse · quadratic roots"
 },
 {
  "id": "bank075-MM2-gp-2",
  "module": "MM2",
  "technique": "Geometric progression · simultaneous sums",
  "text": "A geometric progression has positive terms. Its first two terms sum to 24 and its next two terms sum to 216. Find the fifth term.",
  "options": [
   "648",
   "486",
   "1458",
   "162",
   "54"
  ],
  "answer": 1,
  "solution": "Ratio of the two sums is r²=9, and positivity gives r=3. First term is 6; fifth is 6×3⁴=486.",
  "hint": "Compare the two sums without expanding them.",
  "hint2": "Positivity fixes the sign of the common ratio.",
  "difficulty": "Advanced practice",
  "tags": "Geometric progression · simultaneous sums"
 },
 {
  "id": "bank075-MM2-ap-2",
  "module": "MM2",
  "technique": "Arithmetic progression · sums · symmetry",
  "text": "An arithmetic progression has sum of its first 6 terms equal to 42 and sum of its first 12 terms equal to 156. Find its 18th term.",
  "options": [
   "34",
   "24",
   "18",
   "38",
   "36"
  ],
  "answer": 4,
  "solution": "The average of first 6 terms is 7; for first 12 it is 13. Their difference equals (6/2)d, so d=2. From a+(6−1)= 7, a=2. Term 18= 36.",
  "hint": "Write each average in terms of a and d.",
  "hint2": "Subtract to eliminate a.",
  "difficulty": "Advanced practice",
  "tags": "Arithmetic progression · sums · symmetry"
 },
 {
  "id": "bank075-MM2-infinite-2",
  "module": "MM2",
  "technique": "Infinite geometric series · even and odd indexed terms",
  "text": "A positive convergent geometric series has total 49 and its even-indexed terms sum to 7. Find its first term.",
  "options": [
   "42",
   "35/6",
   "49",
   "245/6",
   "49/6"
  ],
  "answer": 3,
  "solution": "Even-indexed sum / total = r/(1+r) = 1/7; hence r=1/6. First term is total ×(1−r)=245/6.",
  "hint": "Split the series into odd and even index terms.",
  "hint2": "The even sum is r times the odd sum.",
  "difficulty": "Advanced practice",
  "tags": "Infinite geometric series · even and odd indexed terms"
 },
 {
  "id": "bank075-MM3-chord-2",
  "module": "MM3",
  "technique": "Circle · chord · perpendicular bisector",
  "text": "The circle x²+y²=40 meets the vertical line x=6 at two points. A second chord parallel to this one has twice its length. Find the squared distance of the second chord from the origin.",
  "options": [
   "20",
   "24",
   "36",
   "32",
   "40"
  ],
  "answer": 1,
  "solution": "First half-length is 2; second half-length is 4. Distance squared = 40−16=24.",
  "hint": "Use the right triangle from the centre to the midpoint.",
  "hint2": "Doubling chord length doubles its half-length.",
  "difficulty": "Advanced practice",
  "tags": "Circle · chord · perpendicular bisector"
 },
 {
  "id": "bank075-MM3-tangent-2",
  "module": "MM3",
  "technique": "Circle · tangent · distance to line",
  "text": "The line 3x+4y=c is tangent to the circle (x−5)²+(y−2)²=25. Find the product of the two possible values of c.",
  "options": [
   "1154",
   "625",
   "-96",
   "529",
   "23"
  ],
  "answer": 2,
  "solution": "Distance from centre (5,2) to line equals radius 5. Thus |3(5)+8−c|=5(5), giving c=23±25. Product is -96.",
  "hint": "Distance from centre to tangent equals radius.",
  "hint2": "Use a difference of squares.",
  "difficulty": "Advanced practice",
  "tags": "Circle · tangent · distance to line"
 },
 {
  "id": "bank075-MM3-intersect-2",
  "module": "MM3",
  "technique": "Parabola · line · intersection separation",
  "text": "The line y=12x−c intersects y=x² at two points whose x-coordinates differ by 6. Find c.",
  "options": [
   "33",
   "36",
   "30",
   "45",
   "27"
  ],
  "answer": 4,
  "solution": "Intersection equation x²−12x+c=0 has roots 6±3. Their product is 27.",
  "hint": "The midpoint of the roots is fixed by their sum.",
  "hint2": "Use the product of the roots.",
  "difficulty": "Advanced practice",
  "tags": "Parabola · line · intersection separation"
 },
 {
  "id": "bank075-MM4-count-2",
  "module": "MM4",
  "technique": "Trigonometric equations · periodicity · root counting",
  "text": "How many distinct solutions of sin(5x)=1/2 lie in 0≤x<2π?",
  "options": [
   "10",
   "5",
   "9",
   "11",
   "20"
  ],
  "answer": 0,
  "solution": "As x runs over [0,2π), 5x runs over 5 complete periods. Each contains two solutions, so the total is 10.",
  "hint": "Change variables to the entire angle.",
  "hint2": "Count solutions in a single period.",
  "difficulty": "Advanced practice",
  "tags": "Trigonometric equations · periodicity · root counting"
 },
 {
  "id": "bank075-MM4-identity-2",
  "module": "MM4",
  "technique": "Trigonometric identities · exact values · double angle",
  "text": "If sin θ+cos θ=6/5 and θ is real, find sin 2θ.",
  "options": [
   "2/5",
   "11/25",
   "36/25",
   "25/36",
   "6/5"
  ],
  "answer": 1,
  "solution": "Square the given equation: sin²θ+cos²θ+2sinθcosθ=1+sin2θ. Subtract 1 to get 11/25.",
  "hint": "Square the sum.",
  "hint2": "Recognise the double-angle identity.",
  "difficulty": "Advanced practice",
  "tags": "Trigonometric identities · exact values · double angle"
 },
 {
  "id": "bank075-MM4-range-2",
  "module": "MM4",
  "technique": "Trigonometric optimisation · amplitude · double angle",
  "text": "Find the maximum of 5sin²x+9cos²x+6sin x cos x for real x.",
  "options": [
   "5+√13",
   "7+√5",
   "7+5",
   "9+√13",
   "7+√13"
  ],
  "answer": 4,
  "solution": "Use double-angle identities to obtain 7+2cos2x+3sin2x. The sinusoidal amplitude is √(2²+3²)=√13, attained for a suitable angle.",
  "hint": "Rewrite using cos2x and sin2x.",
  "hint2": "The maximum of A cos t+B sin t is √(A²+B²).",
  "difficulty": "Advanced practice",
  "tags": "Trigonometric optimisation · amplitude · double angle"
 },
 {
  "id": "bank075-MM5-exp-2",
  "module": "MM5",
  "technique": "Exponential equations · substitution · product of roots",
  "text": "Let x and y be the two real solutions of 4^t−(96)2^t+2048=0. Find x+y.",
  "options": [
   "6",
   "10",
   "11",
   "5",
   "12"
  ],
  "answer": 2,
  "solution": "Put u=2^t>0. The quadratic roots are 32 and 64. Thus t=5 or 6; their sum is 11.",
  "hint": "Substitute u=2^t.",
  "hint2": "Use the product or factor the quadratic.",
  "difficulty": "Advanced practice",
  "tags": "Exponential equations · substitution · product of roots"
 },
 {
  "id": "bank075-MM5-logs-2",
  "module": "MM5",
  "technique": "Logarithms · domain restrictions · quadratic",
  "text": "Solve log₂(x−1)+log₂(x+1)=log₂(24).",
  "options": [
   "6",
   "25",
   "4",
   "5",
   "-5"
  ],
  "answer": 3,
  "solution": "Domain x>1. Combine logarithms to obtain x²−1=24. Candidates ±5; only the positive candidate is in the domain.",
  "hint": "Find the common logarithm domain first.",
  "hint2": "Combine the logarithms before solving.",
  "difficulty": "Advanced practice",
  "tags": "Logarithms · domain restrictions · quadratic"
 },
 {
  "id": "bank075-MM5-bases-2",
  "module": "MM5",
  "technique": "Change of base · logarithmic identities",
  "text": "If log₂ a=5 and logₐ b=6, find log_b(8a).",
  "options": [
   "5/6",
   "1/10",
   "4/15",
   "15/4",
   "4/3"
  ],
  "answer": 2,
  "solution": "log₂ b=5(6); log₂(8a)=3+5. Change base gives 4/15.",
  "hint": "Convert both logarithms to base 2.",
  "hint2": "Use log of a product.",
  "difficulty": "Advanced practice",
  "tags": "Change of base · logarithmic identities"
 },
 {
  "id": "bank075-MM6-stationary-2",
  "module": "MM6",
  "technique": "Differentiation · cubic · stationary values",
  "text": "For f(x)=x³−75x, find the difference between the local maximum and local minimum values.",
  "options": [
   "10",
   "500",
   "250",
   "100",
   "125"
  ],
  "answer": 1,
  "solution": "f′(x)=3(x²−25), zero at ±5. The local maximum at −5 is 250; the local minimum at 5 is −250. Difference = 500.",
  "hint": "Find both stationary points.",
  "hint2": "The question asks for y-values, not x-values.",
  "difficulty": "Advanced practice",
  "tags": "Differentiation · cubic · stationary values"
 },
 {
  "id": "bank075-MM6-tangent-2",
  "module": "MM6",
  "technique": "Differentiation · tangents · parameter equations",
  "text": "How many distinct tangents to y=x³−15x² pass through (0,0)?",
  "options": [
   "2",
   "4",
   "3",
   "1",
   "0"
  ],
  "answer": 0,
  "solution": "The tangent intercept at a is g(a)=−2a³+15a². Its derivative is −6a(a−5), so g has local minimum 0 at a=0 and local maximum 125 at a=5. Comparing 0 with these extrema gives 2 distinct contact points. A cubic cannot have one tangent touching at two distinct points, since that would require two double roots.",
  "hint": "Express the tangent intercept using f(a)−af′(a).",
  "hint2": "Count distinct roots, not multiplicities.",
  "difficulty": "Advanced practice",
  "tags": "Differentiation · tangents · parameter equations"
 },
 {
  "id": "bank075-MM6-optim-2",
  "module": "MM6",
  "technique": "Optimisation · derivative · constrained area",
  "text": "A rectangle has two vertices on the x-axis and two on y=36−x² above the axis. Its sides are parallel to the axes. If the area is maximal, what is the square of its width?",
  "options": [
   "24",
   "36",
   "12",
   "48",
   "144"
  ],
  "answer": 3,
  "solution": "Let half-width be t>0. Area A=2t(36−t²). Derivative 236−6t²=0, so t²=36/3. Width squared = 4t²=48. The endpoint areas vanish and the stationary value is a maximum.",
  "hint": "Symmetry gives the two top corners at ±t.",
  "hint2": "Differentiate the area, not the perimeter.",
  "difficulty": "Advanced practice",
  "tags": "Optimisation · derivative · constrained area"
 },
 {
  "id": "bank075-MM7-area-2",
  "module": "MM7",
  "technique": "Definite integration · area between curves",
  "text": "Find the area enclosed by y=x² and y=5x.",
  "options": [
   "25/6",
   "125/6",
   "125/12",
   "125/2",
   "125/3"
  ],
  "answer": 1,
  "solution": "Intersections are x=0 and x=5; line lies above parabola between them. Integrate 5x−x² from 0 to 5, obtaining 5³/2−5³/3=125/6.",
  "hint": "Find intersection limits first.",
  "hint2": "Subtract lower function from upper.",
  "difficulty": "Advanced practice",
  "tags": "Definite integration · area between curves"
 },
 {
  "id": "bank075-MM7-symmetry-2",
  "module": "MM7",
  "technique": "Integration · odd and even functions · symmetry",
  "text": "Evaluate ∫ from −5 to 5 of (3x⁴−2x³+1) dx.",
  "options": [
   "1880",
   "3750",
   "3755",
   "4385",
   "3760"
  ],
  "answer": 4,
  "solution": "The odd term integrates to zero over symmetric limits. The even terms give 2[3x⁵/5+x] from 0 to 5, equal to 3760.",
  "hint": "Separate the odd and even terms.",
  "hint2": "Double the even integral on the positive half.",
  "difficulty": "Advanced practice",
  "tags": "Integration · odd and even functions · symmetry"
 },
 {
  "id": "bank075-MM7-signed-2",
  "module": "MM7",
  "technique": "Absolute area · signed integral · zero crossings",
  "text": "Find the total area between y=x²−25 and the x-axis from x=0 to x=10.",
  "options": [
   "500/3",
   "1000/3",
   "125",
   "250",
   "250/3"
  ],
  "answer": 3,
  "solution": "Split at x=5. The first area is ∫(25−x²) = 25³/3. The second is ∫(x²−25) from 5 to 10 = 45³/3. Total is 250.",
  "hint": "The curve changes sign at x=5.",
  "hint2": "Integrate the absolute value in two pieces.",
  "difficulty": "Advanced practice",
  "tags": "Absolute area · signed integral · zero crossings"
 },
 {
  "id": "bank075-MM8-absgraph-2",
  "module": "MM8",
  "technique": "Absolute value graph · intersections · root counting",
  "text": "How many distinct real solutions does |x²−25|=25 have?",
  "options": [
   "1",
   "4",
   "3",
   "0",
   "2"
  ],
  "answer": 2,
  "solution": "Solve x²=25+25 or x²=25−25. Negative values give no real roots, zero gives one, positive gives two; if the two values coincide count only once. Total 3.",
  "hint": "Split into positive and negative cases.",
  "hint2": "Zero gives only one distinct square root.",
  "difficulty": "Advanced practice",
  "tags": "Absolute value graph · intersections · root counting"
 },
 {
  "id": "bank075-MM8-shift-2",
  "module": "MM8",
  "technique": "Graph transformations · horizontal scale · area",
  "text": "The graph y=f(x) encloses area 5 with the x-axis on [1,4], and f(x)≥0 on that interval. Find the area enclosed by y=3f(2x−1) on the corresponding transformed interval.",
  "options": [
   "10/3",
   "15/2",
   "30",
   "15",
   "5/2"
  ],
  "answer": 1,
  "solution": "Horizontal scale is 1/2 and vertical scale is 3. Area scales by 3/2, so area = 15/2.",
  "hint": "Determine the horizontal scale from the argument.",
  "hint2": "Multiply the horizontal and vertical factors.",
  "difficulty": "Advanced practice",
  "tags": "Graph transformations · horizontal scale · area"
 },
 {
  "id": "bank075-MM8-piecewise-2",
  "module": "MM8",
  "technique": "Piecewise graphs · modulus · intersection count",
  "text": "How many distinct real solutions of |x−5|=|2x+5| are there?",
  "options": [
   "4",
   "0",
   "1",
   "2",
   "3"
  ],
  "answer": 3,
  "solution": "Square both sides (equivalent for nonnegative quantities). Factor the difference of squares: (−x−10)(3x)=0. Thus x=0 or x=−10, distinct.",
  "hint": "Both sides are nonnegative, so squaring is reversible.",
  "hint2": "Factor as a difference of squares.",
  "difficulty": "Advanced practice",
  "tags": "Piecewise graphs · modulus · intersection count"
 },
 {
  "id": "bank075-Arg-threshold-2",
  "module": "Arg",
  "technique": "Necessary and sufficient conditions · implication · inequality",
  "text": "For real x, let P be x²>25 and Q be |x|>6. Which description of P as a condition for Q is correct?",
  "options": [
   "Sufficient but not necessary",
   "Neither necessary nor sufficient",
   "The two conditions are both impossible",
   "Necessary but not sufficient",
   "Necessary and sufficient"
  ],
  "answer": 3,
  "solution": "P is equivalent to |x|>5. Compare the nested intervals with Q: |x|>6. Q implies P, but values between the thresholds satisfy P without Q.",
  "hint": "Translate x² into an absolute-value condition.",
  "hint2": "Test both directions separately.",
  "difficulty": "Technique practice",
  "tags": "Necessary and sufficient conditions · implication · inequality"
 },
 {
  "id": "bank075-Arg-negation-2",
  "module": "Arg",
  "technique": "Quantifiers · negation · logic",
  "text": "Which statement is the logical negation of “For every real x>5, there exists a real y such that y²<x” ?",
  "options": [
   "For every x>5, every real y satisfies y²≥x.",
   "There exists x≤5 such that every real y satisfies y²≥x.",
   "There exists x>5 such that every real y satisfies y²>x.",
   "There exists x>5 such that every real y satisfies y²≥x.",
   "There exists x>5 and a real y with y²≥x."
  ],
  "answer": 3,
  "solution": "Negation swaps universal and existential quantifiers, preserves their domains, and replaces the strict inequality by its complement.",
  "hint": "Negate the outer quantifier first.",
  "hint2": "Then negate the inner existential and the inequality.",
  "difficulty": "Technique practice",
  "tags": "Quantifiers · negation · logic"
 },
 {
  "id": "bank075-Arg-contra-2",
  "module": "Arg",
  "technique": "Contrapositive · converse · implication",
  "text": "Which implication is the contrapositive of “If an integer n is divisible by 6, then n is divisible by 3” ?",
  "options": [
   "If n is not divisible by 3, then n is divisible by 6.",
   "If n is not divisible by 6, then n is not divisible by 3.",
   "If n is not divisible by 3, then n is not divisible by 6.",
   "If n is divisible by 3, then n is divisible by 6.",
   "If n is divisible by 6, then n is not divisible by 3."
  ],
  "answer": 2,
  "solution": "The contrapositive of P⇒Q is ¬Q⇒¬P. It is logically equivalent to the original implication.",
  "hint": "Reverse the order and negate both propositions.",
  "hint2": "Do not confuse the contrapositive with the converse.",
  "difficulty": "Technique practice",
  "tags": "Contrapositive · converse · implication"
 },
 {
  "id": "bank075-Prf-bound-2",
  "module": "Prf",
  "technique": "Proof · completing the square · sharp inequality",
  "text": "Find the largest real constant c such that x²−10x+31≥c for all real x.",
  "options": [
   "5",
   "7",
   "6",
   "11",
   "31"
  ],
  "answer": 2,
  "solution": "Complete the square: (x−5)²+6. The square is nonnegative and vanishes at x=5, so 6 is both a valid and sharp bound.",
  "hint": "Complete the square.",
  "hint2": "A sharp bound must be attained.",
  "difficulty": "Technique practice",
  "tags": "Proof · completing the square · sharp inequality"
 },
 {
  "id": "bank075-Prf-divisible-2",
  "module": "Prf",
  "technique": "Proof by divisibility · consecutive integers · modular arithmetic",
  "text": "What is the greatest positive integer that divides (m+5)³−(m+5) for every integer m?",
  "options": [
   "6",
   "24",
   "2",
   "12",
   "3"
  ],
  "answer": 0,
  "solution": "Put t=m+5. Then t³−t=(t−1)t(t+1), a product of three consecutive integers. One is divisible by 3 and at least one by 2, so 6 divides it. Taking t=2 gives exactly 6, proving maximality.",
  "hint": "Factor the expression into consecutive factors.",
  "hint2": "Find one value that rules out larger common divisors.",
  "difficulty": "Technique practice",
  "tags": "Proof by divisibility · consecutive integers · modular arithmetic"
 },
 {
  "id": "bank075-Prf-amgm-2",
  "module": "Prf",
  "technique": "Proof · AM-GM · equality condition",
  "text": "For positive x, which argument correctly proves x+25/x≥10?",
  "options": [
   "Use x²−25≥0 for every x>0.",
   "Since x>0, assume x≥5.",
   "Check x=5 and conclude the inequality holds for all x.",
   "Use (x−5)²≥0 and divide by x>0.",
   "Use (x+5)²≥0 and divide by x>0."
  ],
  "answer": 3,
  "solution": "(x−5)²≥0 expands to x²−10x+25≥0. Divide by positive x and rearrange. Equality holds at x=5.",
  "hint": "Try a perfect square.",
  "hint2": "Division by a positive quantity preserves the inequality.",
  "difficulty": "Technique practice",
  "tags": "Proof · AM-GM · equality condition"
 },
 {
  "id": "bank075-Err-cancel-2",
  "module": "Err",
  "technique": "Invalid proof · division by zero · domain restrictions",
  "text": "A student solves (x−5)(x+6)=0 by dividing by x−5, and concludes x=−6 is the only root. What is the error?",
  "options": [
   "Division assumes x≠5, discarding a valid root.",
   "The zero-product rule applies only to positive factors.",
   "Dividing by any expression always reverses the equality.",
   "The remaining linear equation has no solutions.",
   "Both factors must be zero simultaneously."
  ],
  "answer": 0,
  "solution": "At x=5 the original product is zero but the divisor vanishes. The zero-product rule gives both x=5 and x=−6.",
  "hint": "Check when the divisor is zero.",
  "hint2": "Substitute the discarded value into the original equation.",
  "difficulty": "Technique practice",
  "tags": "Invalid proof · division by zero · domain restrictions"
 },
 {
  "id": "bank075-Err-sqrt-2",
  "module": "Err",
  "technique": "Invalid reasoning · square roots · counterexample",
  "text": "A proof claims √((x−5)²)=x−5 for all real x. Which statement identifies the precise problem?",
  "options": [
   "The equality fails for x<5; the square root equals |x−5|.",
   "Squaring a real number always preserves its sign.",
   "The equality fails only at x=5.",
   "The square root is undefined for all negative x.",
   "The equality is valid only for x<5."
  ],
  "answer": 0,
  "solution": "The principal square root is nonnegative. If x<5, x−5<0 while √((x−5)²)=5−x>0. The claim is valid only for x≥5.",
  "hint": "A principal square root cannot be negative.",
  "hint2": "Find when x−5 is negative.",
  "difficulty": "Technique practice",
  "tags": "Invalid reasoning · square roots · counterexample"
 },
 {
  "id": "bank075-Err-converse-2",
  "module": "Err",
  "technique": "Invalid reasoning · converse · counterexamples",
  "text": "A student argues: if an integer is divisible by 6, it is even. Since 8 is even, it is divisible by 6. Which explanation is correct?",
  "options": [
   "The converse of a true implication need not be true.",
   "The conclusion follows by definition of an even integer.",
   "The contrapositive of every true statement is false.",
   "Every even integer is divisible by every even integer.",
   "The original implication is false."
  ],
  "answer": 0,
  "solution": "The original implication is true, but 8 is not divisible by 6 because 6≥4 and the remainder is 2. This is a counterexample to the converse.",
  "hint": "Identify which implication was used backwards.",
  "hint2": "Test the proposed number by division.",
  "difficulty": "Technique practice",
  "tags": "Invalid reasoning · converse · counterexamples"
 },
 {
  "id": "bank075-M1-round-3",
  "module": "M1",
  "technique": "Average speed · relative motion · round trip",
  "text": "A boat travels 96 km upstream and then 96 km downstream. Its speed in still water is 11 km/h and the current is 5 km/h. Find its average speed in km/h over the round trip.",
  "options": [
   "5",
   "48/11",
   "96",
   "11",
   "96/11"
  ],
  "answer": 4,
  "solution": "Total time = 96/(11−5) + 96/(11+5) = 22 h. Divide total distance 192 by this time: 96/11 km/h.",
  "hint": "Average speed is total distance divided by total time.",
  "hint2": "The upstream and downstream times are not equal.",
  "difficulty": "Technique practice",
  "tags": "Average speed · relative motion · round trip"
 },
 {
  "id": "bank075-M1-tank-3",
  "module": "M1",
  "technique": "Combined rates · work · leak",
  "text": "Two pipes would fill a tank separately in 8 and 16 minutes. A drain would empty a full tank in 24 minutes. The tank begins one quarter full. How many minutes are required to fill it with all three open?",
  "options": [
   "72/7",
   "36/7",
   "48/7",
   "6",
   "36/5"
  ],
  "answer": 1,
  "solution": "Net rate = 1/8+1/16−1/24=7/48 tank/min. Remaining volume is 3/4 tank; time = (3/4)/(7/48) = 36/7.",
  "hint": "Combine rates, not times.",
  "hint2": "Only three quarters of the tank remains.",
  "difficulty": "Technique practice",
  "tags": "Combined rates · work · leak"
 },
 {
  "id": "bank075-M1-scale-3",
  "module": "M1",
  "technique": "Dimensional scaling · surface area · volume",
  "text": "Two similar solid containers have surface areas in the ratio 25:49. The smaller holds 250 cm³. How many cm³ more does the larger hold?",
  "options": [
   "240",
   "48",
   "436",
   "4",
   "686"
  ],
  "answer": 2,
  "solution": "Linear ratio is 5:7; volume ratio is 125:343. Larger capacity is 686; difference is 436.",
  "hint": "Square-root the surface-area ratio.",
  "hint2": "Cube the linear ratio.",
  "difficulty": "Technique practice",
  "tags": "Dimensional scaling · surface area · volume"
 },
 {
  "id": "bank075-M2-remainders-3",
  "module": "M2",
  "technique": "Modular arithmetic · divisibility · powers",
  "text": "Find the remainder when 2^38 + 3^39 is divided by 5.",
  "options": [
   "0",
   "1",
   "2",
   "3",
   "4"
  ],
  "answer": 1,
  "solution": "Both bases have fourth power congruent to 1 modulo 5. Reduce the exponents to 2 and 3. The sum has remainder 1.",
  "hint": "Find a repeating cycle modulo 5.",
  "hint2": "Reduce the exponents modulo 4.",
  "difficulty": "Technique practice",
  "tags": "Modular arithmetic · divisibility · powers"
 },
 {
  "id": "bank075-M2-valuation-3",
  "module": "M2",
  "technique": "Prime factorisation · factorial · divisibility",
  "text": "What is the largest integer e for which 12^e divides 48! ?",
  "options": [
   "22",
   "23",
   "21",
   "24",
   "20"
  ],
  "answer": 0,
  "solution": "12=2²×3. Count factors of 2 and 3 in the factorial using floor sums. There are 46 factors of 2 and 22 of 3. The smaller of half the first count rounded down and the second is the answer.",
  "hint": "Factor 12 into primes.",
  "hint2": "Count multiples of p, p², p³ and so on.",
  "difficulty": "Technique practice",
  "tags": "Prime factorisation · factorial · divisibility"
 },
 {
  "id": "bank075-M2-telescoping-3",
  "module": "M2",
  "technique": "Exact fractions · telescoping · cancellation",
  "text": "Evaluate the sum 1/(2×3) + 1/(3×4) + … + 1/(7×8).",
  "options": [
   "1/2",
   "1/8",
   "3/8",
   "5/8",
   "5/14"
  ],
  "answer": 2,
  "solution": "1/[j(j+1)]=1/j−1/(j+1). All interior terms cancel, leaving 1/2−1/8=3/8.",
  "hint": "Use partial fractions on each summand.",
  "hint2": "Track the first and final terms.",
  "difficulty": "Technique practice",
  "tags": "Exact fractions · telescoping · cancellation"
 },
 {
  "id": "bank075-M3-mix-3",
  "module": "M3",
  "technique": "Mixtures · weighted ratios · replacement",
  "text": "A container initially contains 9 litres of pure juice. One third of its contents is removed and replaced with water, and then one quarter of the well-mixed contents is removed and replaced with water. How many litres of original juice remain?",
  "options": [
   "3",
   "27/4",
   "15/4",
   "21/4",
   "9/2"
  ],
  "answer": 4,
  "solution": "After the first removal 6 L remains. The second removal retains three quarters of that, giving 9×2/3×3/4=9/2 L.",
  "hint": "Track original juice, not total liquid.",
  "hint2": "Multiply retained fractions.",
  "difficulty": "Technique practice",
  "tags": "Mixtures · weighted ratios · replacement"
 },
 {
  "id": "bank075-M3-inverse-3",
  "module": "M3",
  "technique": "Inverse proportion · simultaneous constraints",
  "text": "The quantity y varies directly with x² and inversely with z. If x is multiplied by 5/4 and z by 3/4, what factor multiplies y?",
  "options": [
   "15/16",
   "25/16",
   "5/3",
   "25/12",
   "12/25"
  ],
  "answer": 3,
  "solution": "The ratio is ((5/4)²)/(3/4) = 25/12.",
  "hint": "Use a ratio rather than finding the constant.",
  "hint2": "Remember the square on x.",
  "difficulty": "Technique practice",
  "tags": "Inverse proportion · simultaneous constraints"
 },
 {
  "id": "bank075-M3-share-3",
  "module": "M3",
  "technique": "Ratio · transfer · conservation",
  "text": "A and B share money in the ratio 8:2. A gives B £6, after which they have equal amounts. How much money was shared initially?",
  "options": [
   "12",
   "20",
   "10",
   "40",
   "16"
  ],
  "answer": 1,
  "solution": "Write initial amounts 8t and 2t. Equality after transfer gives (8−2)t=2(8−2), so t=2. Total is 2(8+2)=20.",
  "hint": "A loses exactly what B gains.",
  "hint2": "Use the difference of their starting shares.",
  "difficulty": "Technique practice",
  "tags": "Ratio · transfer · conservation"
 },
 {
  "id": "bank075-M4-symmetric-3",
  "module": "M4",
  "technique": "Symmetric expressions · polynomial identities",
  "text": "Real numbers x and y satisfy x+y=6 and xy=5. Find x⁴+y⁴.",
  "options": [
   "676",
   "624",
   "1296",
   "626",
   "625"
  ],
  "answer": 3,
  "solution": "x²+y²=(x+y)²−2xy=26. Squaring and subtracting 2x²y² gives 626.",
  "hint": "First compute x²+y².",
  "hint2": "Square that sum and remove the cross term.",
  "difficulty": "Technique practice",
  "tags": "Symmetric expressions · polynomial identities"
 },
 {
  "id": "bank075-M4-radical-3",
  "module": "M4",
  "technique": "Radical equations · extraneous roots",
  "text": "How many distinct real solutions does √(x+5) = x+6 have?",
  "options": [
   "1",
   "4",
   "0",
   "2",
   "3"
  ],
  "answer": 2,
  "solution": "Let t=x+6≥0. Squaring gives t²−t+(1)=0. The discriminant 1−4c is negative, so there are no real roots.",
  "hint": "The right side must be nonnegative.",
  "hint2": "Square, then check candidates.",
  "difficulty": "Technique practice",
  "tags": "Radical equations · extraneous roots"
 },
 {
  "id": "bank075-M4-absolute-3",
  "module": "M4",
  "technique": "Absolute value · piecewise linear inequalities",
  "text": "Find the length of the set of real x satisfying |x−6|+|x+6|≤20.",
  "options": [
   "8",
   "12",
   "20",
   "32",
   "10"
  ],
  "answer": 2,
  "solution": "Between −6 and 6, the sum is 12; outside, it is 2|x|. Thus |x|≤10, giving length 20.",
  "hint": "Split at the two absolute-value breakpoints.",
  "hint2": "Outside the central interval the sum is 2|x|.",
  "difficulty": "Technique practice",
  "tags": "Absolute value · piecewise linear inequalities"
 },
 {
  "id": "bank075-M5-projection-3",
  "module": "M5",
  "technique": "Vectors · perpendicular projection · distance",
  "text": "Find the squared distance from the point (6,0) to the line y=2x.",
  "options": [
   "36",
   "144",
   "144/5",
   "48",
   "36/5"
  ],
  "answer": 2,
  "solution": "The line is 2x−y=0. The squared distance is (2×6)²/(2²+1²)=144/5. Alternatively project onto a normal vector (2,−1).",
  "hint": "Use a normal to the line.",
  "hint2": "Squared distance avoids a square root.",
  "difficulty": "Technique practice",
  "tags": "Vectors · perpendicular projection · distance"
 },
 {
  "id": "bank075-M5-similar-3",
  "module": "M5",
  "technique": "Similar triangles · area ratio · geometry",
  "text": "In triangle ABC, D lies on AB with AD:DB=2:7. The line through D parallel to BC meets AC at E. Find the ratio of area ADE to area DBCE, expressed as a fraction.",
  "options": [
   "4/49",
   "2/7",
   "4/81",
   "2/9",
   "4/77"
  ],
  "answer": 4,
  "solution": "Linear ratio AD/AB=2/9; area fraction of ABC is 4/81. Divide this by the remaining fraction to get 4/77.",
  "hint": "Similarity gives a linear scale factor.",
  "hint2": "Compare the small triangle to the remainder, not the whole.",
  "difficulty": "Technique practice",
  "tags": "Similar triangles · area ratio · geometry"
 },
 {
  "id": "bank075-M5-dot-3",
  "module": "M5",
  "technique": "Vector geometry · dot product · perpendicularity",
  "text": "Vectors u=(6,2) and v=(3,t) are perpendicular. Find |u+v|².",
  "options": [
   "49",
   "130",
   "81",
   "121",
   "131"
  ],
  "answer": 1,
  "solution": "u·v=3×6+2t=0, so t=−18/2. Hence |u+v|²=(6+3)²+(2−18/2)²=130.",
  "hint": "A zero dot product means perpendicular.",
  "hint2": "Use Pythagoras or compute the squared components.",
  "difficulty": "Technique practice",
  "tags": "Vector geometry · dot product · perpendicularity"
 },
 {
  "id": "bank075-M6-merge-3",
  "module": "M6",
  "technique": "Combined mean · weighted average · statistics",
  "text": "A group of 8 students has mean score 16. A second group of 10 students has mean score 24. Removing one student from the combined group leaves mean 17. What was the removed score?",
  "options": [
   "79",
   "77",
   "80",
   "81",
   "78"
  ],
  "answer": 0,
  "solution": "Combined total is 368. The remaining 17 students have total 289. Their difference is 79.",
  "hint": "Convert each mean into a total.",
  "hint2": "Subtract the new total from the old total.",
  "difficulty": "Technique practice",
  "tags": "Combined mean · weighted average · statistics"
 },
 {
  "id": "bank075-M6-variance-3",
  "module": "M6",
  "technique": "Variance · affine transformation · statistics",
  "text": "A dataset has mean 7 and variance 9. Every value x is transformed to y=−3x+11. Find E(y²) for the transformed data.",
  "options": [
   "100",
   "450",
   "127",
   "181",
   "81"
  ],
  "answer": 3,
  "solution": "New mean is −3(7)+11=-10; new variance is 9(9). Since E(y²)=Var(y)+E(y)², the result is 181.",
  "hint": "Variance scales with the square of the multiplier.",
  "hint2": "Use the second-moment identity.",
  "difficulty": "Technique practice",
  "tags": "Variance · affine transformation · statistics"
 },
 {
  "id": "bank075-M6-missing-3",
  "module": "M6",
  "technique": "Mean · variance · missing data",
  "text": "Five values are 1, 3, 8, x, y. Their mean is 8, and x−y=2. Find xy.",
  "options": [
   "194",
   "197",
   "195",
   "196",
   "193"
  ],
  "answer": 2,
  "solution": "x+y=5(8)−(1+3+8)=28. Then 4xy=(x+y)²−(x−y)², giving 195.",
  "hint": "Use the total implied by the mean.",
  "hint2": "Use a difference of squares.",
  "difficulty": "Technique practice",
  "tags": "Mean · variance · missing data"
 },
 {
  "id": "bank075-M7-cond-3",
  "module": "M7",
  "technique": "Conditional probability · combinations · hypergeometric",
  "text": "A bag contains 7 red and 6 blue counters. Three are selected without replacement. Given that at least one is red, find the probability exactly two are red.",
  "options": [
   "7/13",
   "3/19",
   "5/38",
   "63/143",
   "9/19"
  ],
  "answer": 4,
  "solution": "Favourable selections: C(7,2)×6=126. Conditional sample space: C(13,3)−C(6,3)=266. Divide to get 9/19.",
  "hint": "Use unordered selections.",
  "hint2": "Remove the all-blue selections from the denominator.",
  "difficulty": "Advanced practice",
  "tags": "Conditional probability · combinations · hypergeometric"
 },
 {
  "id": "bank075-M7-parity-3",
  "module": "M7",
  "technique": "Conditional probability · combinatorics · parity · complementary counting",
  "text": "Three distinct integers are chosen from 1 to 14. Given that their sum is even, find the probability that all three are even.",
  "options": [
   "1/4",
   "5/26",
   "1/2",
   "1/8",
   "5/52"
  ],
  "answer": 1,
  "solution": "Even sum requires zero or two odd integers. Count C(7,3) all-even triples and 7×C(7,2) with two odds. The ratio is 5/26.",
  "hint": "Classify the parity patterns.",
  "hint2": "Condition on even sum before taking the ratio.",
  "difficulty": "Advanced practice",
  "tags": "Conditional probability · combinatorics · parity · complementary counting"
 },
 {
  "id": "bank075-M7-arrange-3",
  "module": "M7",
  "technique": "Conditional probability · permutations · restrictions · complementary counting",
  "text": "8 distinct books are arranged on a shelf. Given that books A and B are not adjacent, what is the probability that book C is immediately next to A?",
  "options": [
   "1/4",
   "1/7",
   "1/3",
   "1/8",
   "2/7"
  ],
  "answer": 4,
  "solution": "Allowed arrangements: (8−2)(7)!. The C,A adjacent arrangements number 2(7)!, of which 2(6)! have A between B and C. Their difference is 2(8−2)(6)!. Divide by the allowed count to obtain 2/7.",
  "hint": "Treat adjacent books as a block.",
  "hint2": "Subtract the arrangements with A between B and C.",
  "difficulty": "Advanced practice",
  "tags": "Conditional probability · permutations · restrictions · complementary counting"
 },
 {
  "id": "bank075-MM1-reciprocal-3",
  "module": "MM1",
  "technique": "Quartic · reciprocal polynomial · root counting",
  "text": "How many distinct real roots does x⁴−(8)x³+(2)x²−(8)x+1=0 have?",
  "options": [
   "3",
   "0",
   "4",
   "1",
   "2"
  ],
  "answer": 4,
  "solution": "Let t=x+1/x. The transformed quadratic has roots 0 and 8. Each t outside [−2,2] gives two distinct x; each endpoint gives one, and interior values give none. Total 2.",
  "hint": "Use the reciprocal symmetry.",
  "hint2": "Treat t=2 separately.",
  "difficulty": "Advanced practice",
  "tags": "Quartic · reciprocal polynomial · root counting"
 },
 {
  "id": "bank075-MM1-range-3",
  "module": "MM1",
  "technique": "Rational function · discriminant · maximum",
  "text": "Find the maximum of f(x)=(x²+12x+1)/(x²+1) for real x.",
  "options": [
   "12",
   "-5",
   "13",
   "7",
   "6"
  ],
  "answer": 3,
  "solution": "f(x)=1+12x/(x²+1). Since (x−1)²≥0, 2x/(x²+1)≤1, with equality at x=1. Maximum = 7.",
  "hint": "Separate the constant term.",
  "hint2": "Use (x−1)²≥0.",
  "difficulty": "Advanced practice",
  "tags": "Rational function · discriminant · maximum"
 },
 {
  "id": "bank075-MM1-compose-3",
  "module": "MM1",
  "technique": "Composite functions · inverse · quadratic roots",
  "text": "Let f(x)=x²−6. How many distinct real x satisfy f(f(x))=0?",
  "options": [
   "3",
   "4",
   "1",
   "2",
   "0"
  ],
  "answer": 1,
  "solution": "f(x)=±√6. Hence x²=6±√6. Both values are strictly positive and distinct, giving four roots.",
  "hint": "Solve the outer function first.",
  "hint2": "Check both resulting values for x².",
  "difficulty": "Advanced practice",
  "tags": "Composite functions · inverse · quadratic roots"
 },
 {
  "id": "bank075-MM2-gp-3",
  "module": "MM2",
  "technique": "Geometric progression · simultaneous sums",
  "text": "A geometric progression has positive terms. Its first two terms sum to 35 and its next two terms sum to 560. Find the fifth term.",
  "options": [
   "1792",
   "2240",
   "112",
   "448",
   "7168"
  ],
  "answer": 0,
  "solution": "Ratio of the two sums is r²=16, and positivity gives r=4. First term is 7; fifth is 7×4⁴=1792.",
  "hint": "Compare the two sums without expanding them.",
  "hint2": "Positivity fixes the sign of the common ratio.",
  "difficulty": "Advanced practice",
  "tags": "Geometric progression · simultaneous sums"
 },
 {
  "id": "bank075-MM2-ap-3",
  "module": "MM2",
  "technique": "Arithmetic progression · sums · symmetry",
  "text": "An arithmetic progression has sum of its first 7 terms equal to 56 and sum of its first 14 terms equal to 210. Find its 21th term.",
  "options": [
   "21",
   "28",
   "42",
   "40",
   "44"
  ],
  "answer": 2,
  "solution": "The average of first 7 terms is 8; for first 14 it is 15. Their difference equals (7/2)d, so d=2. From a+(7−1)= 8, a=2. Term 21= 42.",
  "hint": "Write each average in terms of a and d.",
  "hint2": "Subtract to eliminate a.",
  "difficulty": "Advanced practice",
  "tags": "Arithmetic progression · sums · symmetry"
 },
 {
  "id": "bank075-MM2-infinite-3",
  "module": "MM2",
  "technique": "Infinite geometric series · even and odd indexed terms",
  "text": "A positive convergent geometric series has total 64 and its even-indexed terms sum to 8. Find its first term.",
  "options": [
   "384/7",
   "48/7",
   "64/7",
   "64",
   "56"
  ],
  "answer": 0,
  "solution": "Even-indexed sum / total = r/(1+r) = 1/8; hence r=1/7. First term is total ×(1−r)=384/7.",
  "hint": "Split the series into odd and even index terms.",
  "hint2": "The even sum is r times the odd sum.",
  "difficulty": "Advanced practice",
  "tags": "Infinite geometric series · even and odd indexed terms"
 },
 {
  "id": "bank075-MM3-chord-3",
  "module": "MM3",
  "technique": "Circle · chord · perpendicular bisector",
  "text": "The circle x²+y²=53 meets the vertical line x=7 at two points. A second chord parallel to this one has twice its length. Find the squared distance of the second chord from the origin.",
  "options": [
   "49",
   "53",
   "45",
   "33",
   "37"
  ],
  "answer": 4,
  "solution": "First half-length is 2; second half-length is 4. Distance squared = 53−16=37.",
  "hint": "Use the right triangle from the centre to the midpoint.",
  "hint2": "Doubling chord length doubles its half-length.",
  "difficulty": "Advanced practice",
  "tags": "Circle · chord · perpendicular bisector"
 },
 {
  "id": "bank075-MM3-tangent-3",
  "module": "MM3",
  "technique": "Circle · tangent · distance to line",
  "text": "The line 3x+4y=c is tangent to the circle (x−6)²+(y−2)²=36. Find the product of the two possible values of c.",
  "options": [
   "-224",
   "26",
   "1576",
   "676",
   "900"
  ],
  "answer": 0,
  "solution": "Distance from centre (6,2) to line equals radius 6. Thus |3(6)+8−c|=5(6), giving c=26±30. Product is -224.",
  "hint": "Distance from centre to tangent equals radius.",
  "hint2": "Use a difference of squares.",
  "difficulty": "Advanced practice",
  "tags": "Circle · tangent · distance to line"
 },
 {
  "id": "bank075-MM3-intersect-3",
  "module": "MM3",
  "technique": "Parabola · line · intersection separation",
  "text": "The line y=14x−c intersects y=x² at two points whose x-coordinates differ by 6. Find c.",
  "options": [
   "46",
   "49",
   "58",
   "40",
   "43"
  ],
  "answer": 3,
  "solution": "Intersection equation x²−14x+c=0 has roots 7±3. Their product is 40.",
  "hint": "The midpoint of the roots is fixed by their sum.",
  "hint2": "Use the product of the roots.",
  "difficulty": "Advanced practice",
  "tags": "Parabola · line · intersection separation"
 },
 {
  "id": "bank075-MM4-count-3",
  "module": "MM4",
  "technique": "Trigonometric equations · periodicity · root counting",
  "text": "How many distinct solutions of sin(6x)=1/2 lie in 0≤x<2π?",
  "options": [
   "13",
   "11",
   "12",
   "6",
   "24"
  ],
  "answer": 2,
  "solution": "As x runs over [0,2π), 6x runs over 6 complete periods. Each contains two solutions, so the total is 12.",
  "hint": "Change variables to the entire angle.",
  "hint2": "Count solutions in a single period.",
  "difficulty": "Advanced practice",
  "tags": "Trigonometric equations · periodicity · root counting"
 },
 {
  "id": "bank075-MM4-identity-3",
  "module": "MM4",
  "technique": "Trigonometric identities · exact values · double angle",
  "text": "If sin θ+cos θ=7/6 and θ is real, find sin 2θ.",
  "options": [
   "36/49",
   "13/36",
   "1/3",
   "49/36",
   "7/6"
  ],
  "answer": 1,
  "solution": "Square the given equation: sin²θ+cos²θ+2sinθcosθ=1+sin2θ. Subtract 1 to get 13/36.",
  "hint": "Square the sum.",
  "hint2": "Recognise the double-angle identity.",
  "difficulty": "Advanced practice",
  "tags": "Trigonometric identities · exact values · double angle"
 },
 {
  "id": "bank075-MM4-range-3",
  "module": "MM4",
  "technique": "Trigonometric optimisation · amplitude · double angle",
  "text": "Find the maximum of 6sin²x+10cos²x+6sin x cos x for real x.",
  "options": [
   "8+5",
   "8+√13",
   "8+√5",
   "10+√13",
   "6+√13"
  ],
  "answer": 1,
  "solution": "Use double-angle identities to obtain 8+2cos2x+3sin2x. The sinusoidal amplitude is √(2²+3²)=√13, attained for a suitable angle.",
  "hint": "Rewrite using cos2x and sin2x.",
  "hint2": "The maximum of A cos t+B sin t is √(A²+B²).",
  "difficulty": "Advanced practice",
  "tags": "Trigonometric optimisation · amplitude · double angle"
 },
 {
  "id": "bank075-MM5-exp-3",
  "module": "MM5",
  "technique": "Exponential equations · substitution · product of roots",
  "text": "Let x and y be the two real solutions of 4^t−(192)2^t+8192=0. Find x+y.",
  "options": [
   "14",
   "7",
   "6",
   "13",
   "12"
  ],
  "answer": 3,
  "solution": "Put u=2^t>0. The quadratic roots are 64 and 128. Thus t=6 or 7; their sum is 13.",
  "hint": "Substitute u=2^t.",
  "hint2": "Use the product or factor the quadratic.",
  "difficulty": "Advanced practice",
  "tags": "Exponential equations · substitution · product of roots"
 },
 {
  "id": "bank075-MM5-logs-3",
  "module": "MM5",
  "technique": "Logarithms · domain restrictions · quadratic",
  "text": "Solve log₂(x−1)+log₂(x+1)=log₂(35).",
  "options": [
   "7",
   "-6",
   "5",
   "6",
   "36"
  ],
  "answer": 3,
  "solution": "Domain x>1. Combine logarithms to obtain x²−1=35. Candidates ±6; only the positive candidate is in the domain.",
  "hint": "Find the common logarithm domain first.",
  "hint2": "Combine the logarithms before solving.",
  "difficulty": "Advanced practice",
  "tags": "Logarithms · domain restrictions · quadratic"
 },
 {
  "id": "bank075-MM5-bases-3",
  "module": "MM5",
  "technique": "Change of base · logarithmic identities",
  "text": "If log₂ a=6 and logₐ b=7, find log_b(8a).",
  "options": [
   "3/14",
   "14/3",
   "9/7",
   "6/7",
   "1/14"
  ],
  "answer": 0,
  "solution": "log₂ b=6(7); log₂(8a)=3+6. Change base gives 3/14.",
  "hint": "Convert both logarithms to base 2.",
  "hint2": "Use log of a product.",
  "difficulty": "Advanced practice",
  "tags": "Change of base · logarithmic identities"
 },
 {
  "id": "bank075-MM6-stationary-3",
  "module": "MM6",
  "technique": "Differentiation · cubic · stationary values",
  "text": "For f(x)=x³−108x, find the difference between the local maximum and local minimum values.",
  "options": [
   "216",
   "144",
   "12",
   "864",
   "432"
  ],
  "answer": 3,
  "solution": "f′(x)=3(x²−36), zero at ±6. The local maximum at −6 is 432; the local minimum at 6 is −432. Difference = 864.",
  "hint": "Find both stationary points.",
  "hint2": "The question asks for y-values, not x-values.",
  "difficulty": "Advanced practice",
  "tags": "Differentiation · cubic · stationary values"
 },
 {
  "id": "bank075-MM6-tangent-3",
  "module": "MM6",
  "technique": "Differentiation · tangents · parameter equations",
  "text": "How many distinct tangents to y=x³−18x² pass through (0,108)?",
  "options": [
   "3",
   "2",
   "0",
   "4",
   "1"
  ],
  "answer": 0,
  "solution": "The tangent intercept at a is g(a)=−2a³+18a². Its derivative is −6a(a−6), so g has local minimum 0 at a=0 and local maximum 216 at a=6. Comparing 108 with these extrema gives 3 distinct contact points. A cubic cannot have one tangent touching at two distinct points, since that would require two double roots.",
  "hint": "Express the tangent intercept using f(a)−af′(a).",
  "hint2": "Count distinct roots, not multiplicities.",
  "difficulty": "Advanced practice",
  "tags": "Differentiation · tangents · parameter equations"
 },
 {
  "id": "bank075-MM6-optim-3",
  "module": "MM6",
  "technique": "Optimisation · derivative · constrained area",
  "text": "A rectangle has two vertices on the x-axis and two on y=49−x² above the axis. Its sides are parallel to the axes. If the area is maximal, what is the square of its width?",
  "options": [
   "196",
   "49/3",
   "196/3",
   "98/3",
   "49"
  ],
  "answer": 2,
  "solution": "Let half-width be t>0. Area A=2t(49−t²). Derivative 249−6t²=0, so t²=49/3. Width squared = 4t²=196/3. The endpoint areas vanish and the stationary value is a maximum.",
  "hint": "Symmetry gives the two top corners at ±t.",
  "hint2": "Differentiate the area, not the perimeter.",
  "difficulty": "Advanced practice",
  "tags": "Optimisation · derivative · constrained area"
 },
 {
  "id": "bank075-MM7-area-3",
  "module": "MM7",
  "technique": "Definite integration · area between curves",
  "text": "Find the area enclosed by y=x² and y=6x.",
  "options": [
   "18",
   "36",
   "6",
   "72",
   "108"
  ],
  "answer": 1,
  "solution": "Intersections are x=0 and x=6; line lies above parabola between them. Integrate 6x−x² from 0 to 6, obtaining 6³/2−6³/3=36.",
  "hint": "Find intersection limits first.",
  "hint2": "Subtract lower function from upper.",
  "difficulty": "Advanced practice",
  "tags": "Definite integration · area between curves"
 },
 {
  "id": "bank075-MM7-symmetry-3",
  "module": "MM7",
  "technique": "Integration · odd and even functions · symmetry",
  "text": "Evaluate ∫ from −6 to 6 of (3x⁴−2x³+1) dx.",
  "options": [
   "46686/5",
   "23358/5",
   "46716/5",
   "53196/5",
   "46656/5"
  ],
  "answer": 2,
  "solution": "The odd term integrates to zero over symmetric limits. The even terms give 2[3x⁵/5+x] from 0 to 6, equal to 46716/5.",
  "hint": "Separate the odd and even terms.",
  "hint2": "Double the even integral on the positive half.",
  "difficulty": "Advanced practice",
  "tags": "Integration · odd and even functions · symmetry"
 },
 {
  "id": "bank075-MM7-signed-3",
  "module": "MM7",
  "technique": "Absolute area · signed integral · zero crossings",
  "text": "Find the total area between y=x²−36 and the x-axis from x=0 to x=12.",
  "options": [
   "432",
   "216",
   "576",
   "144",
   "288"
  ],
  "answer": 0,
  "solution": "Split at x=6. The first area is ∫(36−x²) = 26³/3. The second is ∫(x²−36) from 6 to 12 = 46³/3. Total is 432.",
  "hint": "The curve changes sign at x=6.",
  "hint2": "Integrate the absolute value in two pieces.",
  "difficulty": "Advanced practice",
  "tags": "Absolute area · signed integral · zero crossings"
 },
 {
  "id": "bank075-MM8-absgraph-3",
  "module": "MM8",
  "technique": "Absolute value graph · intersections · root counting",
  "text": "How many distinct real solutions does |x²−36|=37 have?",
  "options": [
   "4",
   "3",
   "0",
   "1",
   "2"
  ],
  "answer": 4,
  "solution": "Solve x²=36+37 or x²=36−37. Negative values give no real roots, zero gives one, positive gives two; if the two values coincide count only once. Total 2.",
  "hint": "Split into positive and negative cases.",
  "hint2": "Zero gives only one distinct square root.",
  "difficulty": "Advanced practice",
  "tags": "Absolute value graph · intersections · root counting"
 },
 {
  "id": "bank075-MM8-shift-3",
  "module": "MM8",
  "technique": "Graph transformations · horizontal scale · area",
  "text": "The graph y=f(x) encloses area 6 with the x-axis on [1,4], and f(x)≥0 on that interval. Find the area enclosed by y=3f(2x−1) on the corresponding transformed interval.",
  "options": [
   "9",
   "4",
   "36",
   "3",
   "18"
  ],
  "answer": 0,
  "solution": "Horizontal scale is 1/2 and vertical scale is 3. Area scales by 3/2, so area = 9.",
  "hint": "Determine the horizontal scale from the argument.",
  "hint2": "Multiply the horizontal and vertical factors.",
  "difficulty": "Advanced practice",
  "tags": "Graph transformations · horizontal scale · area"
 },
 {
  "id": "bank075-MM8-piecewise-3",
  "module": "MM8",
  "technique": "Piecewise graphs · modulus · intersection count",
  "text": "How many distinct real solutions of |x−6|=|2x+6| are there?",
  "options": [
   "4",
   "0",
   "2",
   "1",
   "3"
  ],
  "answer": 2,
  "solution": "Square both sides (equivalent for nonnegative quantities). Factor the difference of squares: (−x−12)(3x)=0. Thus x=0 or x=−12, distinct.",
  "hint": "Both sides are nonnegative, so squaring is reversible.",
  "hint2": "Factor as a difference of squares.",
  "difficulty": "Advanced practice",
  "tags": "Piecewise graphs · modulus · intersection count"
 },
 {
  "id": "bank075-Arg-threshold-3",
  "module": "Arg",
  "technique": "Necessary and sufficient conditions · implication · inequality",
  "text": "For real x, let P be x²>49 and Q be |x|>6. Which description of P as a condition for Q is correct?",
  "options": [
   "Necessary but not sufficient",
   "The two conditions are both impossible",
   "Sufficient but not necessary",
   "Necessary and sufficient",
   "Neither necessary nor sufficient"
  ],
  "answer": 2,
  "solution": "P is equivalent to |x|>7. Compare the nested intervals with Q: |x|>6. P implies Q, but values between the thresholds satisfy Q without P.",
  "hint": "Translate x² into an absolute-value condition.",
  "hint2": "Test both directions separately.",
  "difficulty": "Technique practice",
  "tags": "Necessary and sufficient conditions · implication · inequality"
 },
 {
  "id": "bank075-Arg-negation-3",
  "module": "Arg",
  "technique": "Quantifiers · negation · logic",
  "text": "Which statement is the logical negation of “For every real x>6, there exists a real y such that y²<x” ?",
  "options": [
   "There exists x>6 and a real y with y²≥x.",
   "There exists x>6 such that every real y satisfies y²≥x.",
   "There exists x>6 such that every real y satisfies y²>x.",
   "For every x>6, every real y satisfies y²≥x.",
   "There exists x≤6 such that every real y satisfies y²≥x."
  ],
  "answer": 1,
  "solution": "Negation swaps universal and existential quantifiers, preserves their domains, and replaces the strict inequality by its complement.",
  "hint": "Negate the outer quantifier first.",
  "hint2": "Then negate the inner existential and the inequality.",
  "difficulty": "Technique practice",
  "tags": "Quantifiers · negation · logic"
 },
 {
  "id": "bank075-Arg-contra-3",
  "module": "Arg",
  "technique": "Contrapositive · converse · implication",
  "text": "Which implication is the contrapositive of “If an integer n is divisible by 8, then n is divisible by 4” ?",
  "options": [
   "If n is divisible by 4, then n is divisible by 8.",
   "If n is divisible by 8, then n is not divisible by 4.",
   "If n is not divisible by 4, then n is not divisible by 8.",
   "If n is not divisible by 4, then n is divisible by 8.",
   "If n is not divisible by 8, then n is not divisible by 4."
  ],
  "answer": 2,
  "solution": "The contrapositive of P⇒Q is ¬Q⇒¬P. It is logically equivalent to the original implication.",
  "hint": "Reverse the order and negate both propositions.",
  "hint2": "Do not confuse the contrapositive with the converse.",
  "difficulty": "Technique practice",
  "tags": "Contrapositive · converse · implication"
 },
 {
  "id": "bank075-Prf-bound-3",
  "module": "Prf",
  "technique": "Proof · completing the square · sharp inequality",
  "text": "Find the largest real constant c such that x²−12x+43≥c for all real x.",
  "options": [
   "13",
   "43",
   "7",
   "8",
   "6"
  ],
  "answer": 2,
  "solution": "Complete the square: (x−6)²+7. The square is nonnegative and vanishes at x=6, so 7 is both a valid and sharp bound.",
  "hint": "Complete the square.",
  "hint2": "A sharp bound must be attained.",
  "difficulty": "Technique practice",
  "tags": "Proof · completing the square · sharp inequality"
 },
 {
  "id": "bank075-Prf-divisible-3",
  "module": "Prf",
  "technique": "Proof by divisibility · consecutive integers · modular arithmetic",
  "text": "What is the greatest positive integer that divides (m+6)³−(m+6) for every integer m?",
  "options": [
   "3",
   "6",
   "12",
   "24",
   "2"
  ],
  "answer": 1,
  "solution": "Put t=m+6. Then t³−t=(t−1)t(t+1), a product of three consecutive integers. One is divisible by 3 and at least one by 2, so 6 divides it. Taking t=2 gives exactly 6, proving maximality.",
  "hint": "Factor the expression into consecutive factors.",
  "hint2": "Find one value that rules out larger common divisors.",
  "difficulty": "Technique practice",
  "tags": "Proof by divisibility · consecutive integers · modular arithmetic"
 },
 {
  "id": "bank075-Prf-amgm-3",
  "module": "Prf",
  "technique": "Proof · AM-GM · equality condition",
  "text": "For positive x, which argument correctly proves x+36/x≥12?",
  "options": [
   "Use (x−6)²≥0 and divide by x>0.",
   "Use (x+6)²≥0 and divide by x>0.",
   "Check x=6 and conclude the inequality holds for all x.",
   "Use x²−36≥0 for every x>0.",
   "Since x>0, assume x≥6."
  ],
  "answer": 0,
  "solution": "(x−6)²≥0 expands to x²−12x+36≥0. Divide by positive x and rearrange. Equality holds at x=6.",
  "hint": "Try a perfect square.",
  "hint2": "Division by a positive quantity preserves the inequality.",
  "difficulty": "Technique practice",
  "tags": "Proof · AM-GM · equality condition"
 },
 {
  "id": "bank075-Err-cancel-3",
  "module": "Err",
  "technique": "Invalid proof · division by zero · domain restrictions",
  "text": "A student solves (x−6)(x+7)=0 by dividing by x−6, and concludes x=−7 is the only root. What is the error?",
  "options": [
   "The remaining linear equation has no solutions.",
   "Division assumes x≠6, discarding a valid root.",
   "Both factors must be zero simultaneously.",
   "Dividing by any expression always reverses the equality.",
   "The zero-product rule applies only to positive factors."
  ],
  "answer": 1,
  "solution": "At x=6 the original product is zero but the divisor vanishes. The zero-product rule gives both x=6 and x=−7.",
  "hint": "Check when the divisor is zero.",
  "hint2": "Substitute the discarded value into the original equation.",
  "difficulty": "Technique practice",
  "tags": "Invalid proof · division by zero · domain restrictions"
 },
 {
  "id": "bank075-Err-sqrt-3",
  "module": "Err",
  "technique": "Invalid reasoning · square roots · counterexample",
  "text": "A proof claims √((x−6)²)=x−6 for all real x. Which statement identifies the precise problem?",
  "options": [
   "The equality fails for x<6; the square root equals |x−6|.",
   "The square root is undefined for all negative x.",
   "Squaring a real number always preserves its sign.",
   "The equality is valid only for x<6.",
   "The equality fails only at x=6."
  ],
  "answer": 0,
  "solution": "The principal square root is nonnegative. If x<6, x−6<0 while √((x−6)²)=6−x>0. The claim is valid only for x≥6.",
  "hint": "A principal square root cannot be negative.",
  "hint2": "Find when x−6 is negative.",
  "difficulty": "Technique practice",
  "tags": "Invalid reasoning · square roots · counterexample"
 },
 {
  "id": "bank075-Err-converse-3",
  "module": "Err",
  "technique": "Invalid reasoning · converse · counterexamples",
  "text": "A student argues: if an integer is divisible by 8, it is even. Since 10 is even, it is divisible by 8. Which explanation is correct?",
  "options": [
   "Every even integer is divisible by every even integer.",
   "The conclusion follows by definition of an even integer.",
   "The converse of a true implication need not be true.",
   "The original implication is false.",
   "The contrapositive of every true statement is false."
  ],
  "answer": 2,
  "solution": "The original implication is true, but 10 is not divisible by 8 because 8≥4 and the remainder is 2. This is a counterexample to the converse.",
  "hint": "Identify which implication was used backwards.",
  "hint2": "Test the proposed number by division.",
  "difficulty": "Technique practice",
  "tags": "Invalid reasoning · converse · counterexamples"
 },
 {
  "id": "bank075-M1-round-4",
  "module": "M1",
  "technique": "Average speed · relative motion · round trip",
  "text": "A boat travels 133 km upstream and then 133 km downstream. Its speed in still water is 13 km/h and the current is 6 km/h. Find its average speed in km/h over the round trip.",
  "options": [
   "13",
   "133/13",
   "6",
   "133/26",
   "133"
  ],
  "answer": 1,
  "solution": "Total time = 133/(13−6) + 133/(13+6) = 26 h. Divide total distance 266 by this time: 133/13 km/h.",
  "hint": "Average speed is total distance divided by total time.",
  "hint2": "The upstream and downstream times are not equal.",
  "difficulty": "Technique practice",
  "tags": "Average speed · relative motion · round trip"
 },
 {
  "id": "bank075-M1-tank-4",
  "module": "M1",
  "technique": "Combined rates · work · leak",
  "text": "Two pipes would fill a tank separately in 9 and 18 minutes. A drain would empty a full tank in 27 minutes. The tank begins one quarter full. How many minutes are required to fill it with all three open?",
  "options": [
   "54/7",
   "81/14",
   "27/4",
   "81/7",
   "81/10"
  ],
  "answer": 1,
  "solution": "Net rate = 1/9+1/18−1/27=7/54 tank/min. Remaining volume is 3/4 tank; time = (3/4)/(7/54) = 81/14.",
  "hint": "Combine rates, not times.",
  "hint2": "Only three quarters of the tank remains.",
  "difficulty": "Technique practice",
  "tags": "Combined rates · work · leak"
 },
 {
  "id": "bank075-M1-scale-4",
  "module": "M1",
  "technique": "Dimensional scaling · surface area · volume",
  "text": "Two similar solid containers have surface areas in the ratio 36:64. The smaller holds 432 cm³. How many cm³ more does the larger hold?",
  "options": [
   "56",
   "592",
   "4",
   "1024",
   "336"
  ],
  "answer": 1,
  "solution": "Linear ratio is 6:8; volume ratio is 216:512. Larger capacity is 1024; difference is 592.",
  "hint": "Square-root the surface-area ratio.",
  "hint2": "Cube the linear ratio.",
  "difficulty": "Technique practice",
  "tags": "Dimensional scaling · surface area · volume"
 },
 {
  "id": "bank075-M2-remainders-4",
  "module": "M2",
  "technique": "Modular arithmetic · divisibility · powers",
  "text": "Find the remainder when 2^47 + 3^44 is divided by 5.",
  "options": [
   "0",
   "1",
   "2",
   "3",
   "4"
  ],
  "answer": 4,
  "solution": "Both bases have fourth power congruent to 1 modulo 5. Reduce the exponents to 3 and 0. The sum has remainder 4.",
  "hint": "Find a repeating cycle modulo 5.",
  "hint2": "Reduce the exponents modulo 4.",
  "difficulty": "Technique practice",
  "tags": "Modular arithmetic · divisibility · powers"
 },
 {
  "id": "bank075-M2-valuation-4",
  "module": "M2",
  "technique": "Prime factorisation · factorial · divisibility",
  "text": "What is the largest integer e for which 12^e divides 54! ?",
  "options": [
   "24",
   "23",
   "26",
   "25",
   "27"
  ],
  "answer": 3,
  "solution": "12=2²×3. Count factors of 2 and 3 in the factorial using floor sums. There are 50 factors of 2 and 26 of 3. The smaller of half the first count rounded down and the second is the answer.",
  "hint": "Factor 12 into primes.",
  "hint2": "Count multiples of p, p², p³ and so on.",
  "difficulty": "Technique practice",
  "tags": "Prime factorisation · factorial · divisibility"
 },
 {
  "id": "bank075-M2-telescoping-4",
  "module": "M2",
  "technique": "Exact fractions · telescoping · cancellation",
  "text": "Evaluate the sum 1/(2×3) + 1/(3×4) + … + 1/(8×9).",
  "options": [
   "3/8",
   "1/2",
   "1/9",
   "7/18",
   "11/18"
  ],
  "answer": 3,
  "solution": "1/[j(j+1)]=1/j−1/(j+1). All interior terms cancel, leaving 1/2−1/9=7/18.",
  "hint": "Use partial fractions on each summand.",
  "hint2": "Track the first and final terms.",
  "difficulty": "Technique practice",
  "tags": "Exact fractions · telescoping · cancellation"
 },
 {
  "id": "bank075-M3-mix-4",
  "module": "M3",
  "technique": "Mixtures · weighted ratios · replacement",
  "text": "A container initially contains 10 litres of pure juice. One third of its contents is removed and replaced with water, and then one quarter of the well-mixed contents is removed and replaced with water. How many litres of original juice remain?",
  "options": [
   "35/6",
   "25/6",
   "10/3",
   "15/2",
   "5"
  ],
  "answer": 4,
  "solution": "After the first removal 20/3 L remains. The second removal retains three quarters of that, giving 10×2/3×3/4=5 L.",
  "hint": "Track original juice, not total liquid.",
  "hint2": "Multiply retained fractions.",
  "difficulty": "Technique practice",
  "tags": "Mixtures · weighted ratios · replacement"
 },
 {
  "id": "bank075-M3-inverse-4",
  "module": "M3",
  "technique": "Inverse proportion · simultaneous constraints",
  "text": "The quantity y varies directly with x² and inversely with z. If x is multiplied by 6/5 and z by 4/5, what factor multiplies y?",
  "options": [
   "3/2",
   "24/25",
   "36/25",
   "9/5",
   "5/9"
  ],
  "answer": 3,
  "solution": "The ratio is ((6/5)²)/(4/5) = 9/5.",
  "hint": "Use a ratio rather than finding the constant.",
  "hint2": "Remember the square on x.",
  "difficulty": "Technique practice",
  "tags": "Inverse proportion · simultaneous constraints"
 },
 {
  "id": "bank075-M3-share-4",
  "module": "M3",
  "technique": "Ratio · transfer · conservation",
  "text": "A and B share money in the ratio 9:2. A gives B £7, after which they have equal amounts. How much money was shared initially?",
  "options": [
   "14",
   "18",
   "22",
   "11",
   "44"
  ],
  "answer": 2,
  "solution": "Write initial amounts 9t and 2t. Equality after transfer gives (9−2)t=2(9−2), so t=2. Total is 2(9+2)=22.",
  "hint": "A loses exactly what B gains.",
  "hint2": "Use the difference of their starting shares.",
  "difficulty": "Technique practice",
  "tags": "Ratio · transfer · conservation"
 },
 {
  "id": "bank075-M4-symmetric-4",
  "module": "M4",
  "technique": "Symmetric expressions · polynomial identities",
  "text": "Real numbers x and y satisfy x+y=7 and xy=6. Find x⁴+y⁴.",
  "options": [
   "1295",
   "1296",
   "2401",
   "1369",
   "1297"
  ],
  "answer": 4,
  "solution": "x²+y²=(x+y)²−2xy=37. Squaring and subtracting 2x²y² gives 1297.",
  "hint": "First compute x²+y².",
  "hint2": "Square that sum and remove the cross term.",
  "difficulty": "Technique practice",
  "tags": "Symmetric expressions · polynomial identities"
 },
 {
  "id": "bank075-M4-radical-4",
  "module": "M4",
  "technique": "Radical equations · extraneous roots",
  "text": "How many distinct real solutions does √(x+5) = x+7 have?",
  "options": [
   "3",
   "2",
   "4",
   "0",
   "1"
  ],
  "answer": 3,
  "solution": "Let t=x+7≥0. Squaring gives t²−t+(2)=0. The discriminant 1−4c is negative, so there are no real roots.",
  "hint": "The right side must be nonnegative.",
  "hint2": "Square, then check candidates.",
  "difficulty": "Technique practice",
  "tags": "Radical equations · extraneous roots"
 },
 {
  "id": "bank075-M4-absolute-4",
  "module": "M4",
  "technique": "Absolute value · piecewise linear inequalities",
  "text": "Find the length of the set of real x satisfying |x−7|+|x+7|≤23.",
  "options": [
   "9",
   "37",
   "23",
   "23/2",
   "14"
  ],
  "answer": 2,
  "solution": "Between −7 and 7, the sum is 14; outside, it is 2|x|. Thus |x|≤23/2, giving length 23.",
  "hint": "Split at the two absolute-value breakpoints.",
  "hint2": "Outside the central interval the sum is 2|x|.",
  "difficulty": "Technique practice",
  "tags": "Absolute value · piecewise linear inequalities"
 },
 {
  "id": "bank075-M5-projection-4",
  "module": "M5",
  "technique": "Vectors · perpendicular projection · distance",
  "text": "Find the squared distance from the point (7,0) to the line y=2x.",
  "options": [
   "196/5",
   "49",
   "49/5",
   "196",
   "196/3"
  ],
  "answer": 0,
  "solution": "The line is 2x−y=0. The squared distance is (2×7)²/(2²+1²)=196/5. Alternatively project onto a normal vector (2,−1).",
  "hint": "Use a normal to the line.",
  "hint2": "Squared distance avoids a square root.",
  "difficulty": "Technique practice",
  "tags": "Vectors · perpendicular projection · distance"
 },
 {
  "id": "bank075-M5-similar-4",
  "module": "M5",
  "technique": "Similar triangles · area ratio · geometry",
  "text": "In triangle ABC, D lies on AB with AD:DB=2:8. The line through D parallel to BC meets AC at E. Find the ratio of area ADE to area DBCE, expressed as a fraction.",
  "options": [
   "1/5",
   "1/25",
   "1/4",
   "1/24",
   "1/16"
  ],
  "answer": 3,
  "solution": "Linear ratio AD/AB=2/10; area fraction of ABC is 4/100. Divide this by the remaining fraction to get 1/24.",
  "hint": "Similarity gives a linear scale factor.",
  "hint2": "Compare the small triangle to the remainder, not the whole.",
  "difficulty": "Technique practice",
  "tags": "Similar triangles · area ratio · geometry"
 },
 {
  "id": "bank075-M5-dot-4",
  "module": "M5",
  "technique": "Vector geometry · dot product · perpendicularity",
  "text": "Vectors u=(7,2) and v=(3,t) are perpendicular. Find |u+v|².",
  "options": [
   "62",
   "441/4",
   "653/4",
   "100",
   "689/4"
  ],
  "answer": 4,
  "solution": "u·v=3×7+2t=0, so t=−21/2. Hence |u+v|²=(7+3)²+(2−21/2)²=689/4.",
  "hint": "A zero dot product means perpendicular.",
  "hint2": "Use Pythagoras or compute the squared components.",
  "difficulty": "Technique practice",
  "tags": "Vector geometry · dot product · perpendicularity"
 },
 {
  "id": "bank075-M6-merge-4",
  "module": "M6",
  "technique": "Combined mean · weighted average · statistics",
  "text": "A group of 9 students has mean score 18. A second group of 11 students has mean score 27. Removing one student from the combined group leaves mean 19. What was the removed score?",
  "options": [
   "98",
   "96",
   "99",
   "100",
   "97"
  ],
  "answer": 0,
  "solution": "Combined total is 459. The remaining 19 students have total 361. Their difference is 98.",
  "hint": "Convert each mean into a total.",
  "hint2": "Subtract the new total from the old total.",
  "difficulty": "Technique practice",
  "tags": "Combined mean · weighted average · statistics"
 },
 {
  "id": "bank075-M6-variance-4",
  "module": "M6",
  "technique": "Variance · affine transformation · statistics",
  "text": "A dataset has mean 8 and variance 10. Every value x is transformed to y=−3x+12. Find E(y²) for the transformed data.",
  "options": [
   "586",
   "234",
   "144",
   "90",
   "174"
  ],
  "answer": 1,
  "solution": "New mean is −3(8)+12=-12; new variance is 9(10). Since E(y²)=Var(y)+E(y)², the result is 234.",
  "hint": "Variance scales with the square of the multiplier.",
  "hint2": "Use the second-moment identity.",
  "difficulty": "Technique practice",
  "tags": "Variance · affine transformation · statistics"
 },
 {
  "id": "bank075-M6-missing-4",
  "module": "M6",
  "technique": "Mean · variance · missing data",
  "text": "Five values are 1, 3, 9, x, y. Their mean is 9, and x−y=2. Find xy.",
  "options": [
   "255",
   "253",
   "256",
   "254",
   "257"
  ],
  "answer": 0,
  "solution": "x+y=5(9)−(1+3+9)=32. Then 4xy=(x+y)²−(x−y)², giving 255.",
  "hint": "Use the total implied by the mean.",
  "hint2": "Use a difference of squares.",
  "difficulty": "Technique practice",
  "tags": "Mean · variance · missing data"
 },
 {
  "id": "bank075-M7-cond-4",
  "module": "M7",
  "technique": "Conditional probability · combinations · hypergeometric",
  "text": "A bag contains 8 red and 7 blue counters. Three are selected without replacement. Given that at least one is red, find the probability exactly two are red.",
  "options": [
   "8/15",
   "2/15",
   "7/15",
   "28/65",
   "22/15"
  ],
  "answer": 2,
  "solution": "Favourable selections: C(8,2)×7=196. Conditional sample space: C(15,3)−C(7,3)=420. Divide to get 7/15.",
  "hint": "Use unordered selections.",
  "hint2": "Remove the all-blue selections from the denominator.",
  "difficulty": "Advanced practice",
  "tags": "Conditional probability · combinations · hypergeometric"
 },
 {
  "id": "bank075-M7-parity-4",
  "module": "M7",
  "technique": "Conditional probability · combinatorics · parity · complementary counting",
  "text": "Three distinct integers are chosen from 1 to 16. Given that their sum is even, find the probability that all three are even.",
  "options": [
   "1/2",
   "1/10",
   "1/5",
   "1/8",
   "1/4"
  ],
  "answer": 2,
  "solution": "Even sum requires zero or two odd integers. Count C(8,3) all-even triples and 8×C(8,2) with two odds. The ratio is 1/5.",
  "hint": "Classify the parity patterns.",
  "hint2": "Condition on even sum before taking the ratio.",
  "difficulty": "Advanced practice",
  "tags": "Conditional probability · combinatorics · parity · complementary counting"
 },
 {
  "id": "bank075-M7-arrange-4",
  "module": "M7",
  "technique": "Conditional probability · permutations · restrictions · complementary counting",
  "text": "9 distinct books are arranged on a shelf. Given that books A and B are not adjacent, what is the probability that book C is immediately next to A?",
  "options": [
   "1/9",
   "1/4",
   "2/9",
   "1/8",
   "2/7"
  ],
  "answer": 1,
  "solution": "Allowed arrangements: (9−2)(8)!. The C,A adjacent arrangements number 2(8)!, of which 2(7)! have A between B and C. Their difference is 2(9−2)(7)!. Divide by the allowed count to obtain 2/8.",
  "hint": "Treat adjacent books as a block.",
  "hint2": "Subtract the arrangements with A between B and C.",
  "difficulty": "Advanced practice",
  "tags": "Conditional probability · permutations · restrictions · complementary counting"
 },
 {
  "id": "bank075-MM1-reciprocal-4",
  "module": "MM1",
  "technique": "Quartic · reciprocal polynomial · root counting",
  "text": "How many distinct real roots does x⁴−(11)x³+(20)x²−(11)x+1=0 have?",
  "options": [
   "3",
   "2",
   "4",
   "0",
   "1"
  ],
  "answer": 0,
  "solution": "Let t=x+1/x. The transformed quadratic has roots 2 and 9. Each t outside [−2,2] gives two distinct x; each endpoint gives one, and interior values give none. Total 3.",
  "hint": "Use the reciprocal symmetry.",
  "hint2": "Treat t=2 separately.",
  "difficulty": "Advanced practice",
  "tags": "Quartic · reciprocal polynomial · root counting"
 },
 {
  "id": "bank075-MM1-range-4",
  "module": "MM1",
  "technique": "Rational function · discriminant · maximum",
  "text": "Find the maximum of f(x)=(x²+14x+1)/(x²+1) for real x.",
  "options": [
   "7",
   "14",
   "-6",
   "8",
   "15"
  ],
  "answer": 3,
  "solution": "f(x)=1+14x/(x²+1). Since (x−1)²≥0, 2x/(x²+1)≤1, with equality at x=1. Maximum = 8.",
  "hint": "Separate the constant term.",
  "hint2": "Use (x−1)²≥0.",
  "difficulty": "Advanced practice",
  "tags": "Rational function · discriminant · maximum"
 },
 {
  "id": "bank075-MM1-compose-4",
  "module": "MM1",
  "technique": "Composite functions · inverse · quadratic roots",
  "text": "Let f(x)=x²−7. How many distinct real x satisfy f(f(x))=0?",
  "options": [
   "0",
   "4",
   "2",
   "3",
   "1"
  ],
  "answer": 1,
  "solution": "f(x)=±√7. Hence x²=7±√7. Both values are strictly positive and distinct, giving four roots.",
  "hint": "Solve the outer function first.",
  "hint2": "Check both resulting values for x².",
  "difficulty": "Advanced practice",
  "tags": "Composite functions · inverse · quadratic roots"
 },
 {
  "id": "bank075-MM2-gp-4",
  "module": "MM2",
  "technique": "Geometric progression · simultaneous sums",
  "text": "A geometric progression has positive terms. Its first two terms sum to 24 and its next two terms sum to 96. Find the fifth term.",
  "options": [
   "256",
   "128",
   "192",
   "32",
   "64"
  ],
  "answer": 1,
  "solution": "Ratio of the two sums is r²=4, and positivity gives r=2. First term is 8; fifth is 8×2⁴=128.",
  "hint": "Compare the two sums without expanding them.",
  "hint2": "Positivity fixes the sign of the common ratio.",
  "difficulty": "Advanced practice",
  "tags": "Geometric progression · simultaneous sums"
 },
 {
  "id": "bank075-MM2-ap-4",
  "module": "MM2",
  "technique": "Arithmetic progression · sums · symmetry",
  "text": "An arithmetic progression has sum of its first 8 terms equal to 72 and sum of its first 16 terms equal to 272. Find its 24th term.",
  "options": [
   "32",
   "48",
   "50",
   "24",
   "46"
  ],
  "answer": 1,
  "solution": "The average of first 8 terms is 9; for first 16 it is 17. Their difference equals (8/2)d, so d=2. From a+(8−1)= 9, a=2. Term 24= 48.",
  "hint": "Write each average in terms of a and d.",
  "hint2": "Subtract to eliminate a.",
  "difficulty": "Advanced practice",
  "tags": "Arithmetic progression · sums · symmetry"
 },
 {
  "id": "bank075-MM2-infinite-4",
  "module": "MM2",
  "technique": "Infinite geometric series · even and odd indexed terms",
  "text": "A positive convergent geometric series has total 81 and its even-indexed terms sum to 9. Find its first term.",
  "options": [
   "63/8",
   "567/8",
   "81/8",
   "81",
   "72"
  ],
  "answer": 1,
  "solution": "Even-indexed sum / total = r/(1+r) = 1/9; hence r=1/8. First term is total ×(1−r)=567/8.",
  "hint": "Split the series into odd and even index terms.",
  "hint2": "The even sum is r times the odd sum.",
  "difficulty": "Advanced practice",
  "tags": "Infinite geometric series · even and odd indexed terms"
 },
 {
  "id": "bank075-MM3-chord-4",
  "module": "MM3",
  "technique": "Circle · chord · perpendicular bisector",
  "text": "The circle x²+y²=68 meets the vertical line x=8 at two points. A second chord parallel to this one has twice its length. Find the squared distance of the second chord from the origin.",
  "options": [
   "64",
   "52",
   "60",
   "68",
   "48"
  ],
  "answer": 1,
  "solution": "First half-length is 2; second half-length is 4. Distance squared = 68−16=52.",
  "hint": "Use the right triangle from the centre to the midpoint.",
  "hint2": "Doubling chord length doubles its half-length.",
  "difficulty": "Advanced practice",
  "tags": "Circle · chord · perpendicular bisector"
 },
 {
  "id": "bank075-MM3-tangent-4",
  "module": "MM3",
  "technique": "Circle · tangent · distance to line",
  "text": "The line 3x+4y=c is tangent to the circle (x−7)²+(y−2)²=49. Find the product of the two possible values of c.",
  "options": [
   "1225",
   "-384",
   "841",
   "29",
   "2066"
  ],
  "answer": 1,
  "solution": "Distance from centre (7,2) to line equals radius 7. Thus |3(7)+8−c|=5(7), giving c=29±35. Product is -384.",
  "hint": "Distance from centre to tangent equals radius.",
  "hint2": "Use a difference of squares.",
  "difficulty": "Advanced practice",
  "tags": "Circle · tangent · distance to line"
 },
 {
  "id": "bank075-MM3-intersect-4",
  "module": "MM3",
  "technique": "Parabola · line · intersection separation",
  "text": "The line y=16x−c intersects y=x² at two points whose x-coordinates differ by 6. Find c.",
  "options": [
   "61",
   "58",
   "64",
   "55",
   "73"
  ],
  "answer": 3,
  "solution": "Intersection equation x²−16x+c=0 has roots 8±3. Their product is 55.",
  "hint": "The midpoint of the roots is fixed by their sum.",
  "hint2": "Use the product of the roots.",
  "difficulty": "Advanced practice",
  "tags": "Parabola · line · intersection separation"
 },
 {
  "id": "bank075-MM4-count-4",
  "module": "MM4",
  "technique": "Trigonometric equations · periodicity · root counting",
  "text": "How many distinct solutions of sin(7x)=1/2 lie in 0≤x<2π?",
  "options": [
   "13",
   "14",
   "15",
   "7",
   "28"
  ],
  "answer": 1,
  "solution": "As x runs over [0,2π), 7x runs over 7 complete periods. Each contains two solutions, so the total is 14.",
  "hint": "Change variables to the entire angle.",
  "hint2": "Count solutions in a single period.",
  "difficulty": "Advanced practice",
  "tags": "Trigonometric equations · periodicity · root counting"
 },
 {
  "id": "bank075-MM4-identity-4",
  "module": "MM4",
  "technique": "Trigonometric identities · exact values · double angle",
  "text": "If sin θ+cos θ=8/7 and θ is real, find sin 2θ.",
  "options": [
   "8/7",
   "64/49",
   "49/64",
   "15/49",
   "2/7"
  ],
  "answer": 3,
  "solution": "Square the given equation: sin²θ+cos²θ+2sinθcosθ=1+sin2θ. Subtract 1 to get 15/49.",
  "hint": "Square the sum.",
  "hint2": "Recognise the double-angle identity.",
  "difficulty": "Advanced practice",
  "tags": "Trigonometric identities · exact values · double angle"
 },
 {
  "id": "bank075-MM4-range-4",
  "module": "MM4",
  "technique": "Trigonometric optimisation · amplitude · double angle",
  "text": "Find the maximum of 7sin²x+11cos²x+6sin x cos x for real x.",
  "options": [
   "7+√13",
   "9+√13",
   "9+5",
   "11+√13",
   "9+√5"
  ],
  "answer": 1,
  "solution": "Use double-angle identities to obtain 9+2cos2x+3sin2x. The sinusoidal amplitude is √(2²+3²)=√13, attained for a suitable angle.",
  "hint": "Rewrite using cos2x and sin2x.",
  "hint2": "The maximum of A cos t+B sin t is √(A²+B²).",
  "difficulty": "Advanced practice",
  "tags": "Trigonometric optimisation · amplitude · double angle"
 },
 {
  "id": "bank075-MM5-exp-4",
  "module": "MM5",
  "technique": "Exponential equations · substitution · product of roots",
  "text": "Let x and y be the two real solutions of 4^t−(384)2^t+32768=0. Find x+y.",
  "options": [
   "7",
   "14",
   "15",
   "8",
   "16"
  ],
  "answer": 2,
  "solution": "Put u=2^t>0. The quadratic roots are 128 and 256. Thus t=7 or 8; their sum is 15.",
  "hint": "Substitute u=2^t.",
  "hint2": "Use the product or factor the quadratic.",
  "difficulty": "Advanced practice",
  "tags": "Exponential equations · substitution · product of roots"
 },
 {
  "id": "bank075-MM5-logs-4",
  "module": "MM5",
  "technique": "Logarithms · domain restrictions · quadratic",
  "text": "Solve log₂(x−1)+log₂(x+1)=log₂(48).",
  "options": [
   "-7",
   "8",
   "49",
   "6",
   "7"
  ],
  "answer": 4,
  "solution": "Domain x>1. Combine logarithms to obtain x²−1=48. Candidates ±7; only the positive candidate is in the domain.",
  "hint": "Find the common logarithm domain first.",
  "hint2": "Combine the logarithms before solving.",
  "difficulty": "Advanced practice",
  "tags": "Logarithms · domain restrictions · quadratic"
 },
 {
  "id": "bank075-MM5-bases-4",
  "module": "MM5",
  "technique": "Change of base · logarithmic identities",
  "text": "If log₂ a=7 and logₐ b=8, find log_b(8a).",
  "options": [
   "7/8",
   "3/56",
   "5/4",
   "28/5",
   "5/28"
  ],
  "answer": 4,
  "solution": "log₂ b=7(8); log₂(8a)=3+7. Change base gives 5/28.",
  "hint": "Convert both logarithms to base 2.",
  "hint2": "Use log of a product.",
  "difficulty": "Advanced practice",
  "tags": "Change of base · logarithmic identities"
 },
 {
  "id": "bank075-MM6-stationary-4",
  "module": "MM6",
  "technique": "Differentiation · cubic · stationary values",
  "text": "For f(x)=x³−147x, find the difference between the local maximum and local minimum values.",
  "options": [
   "196",
   "686",
   "14",
   "1372",
   "343"
  ],
  "answer": 3,
  "solution": "f′(x)=3(x²−49), zero at ±7. The local maximum at −7 is 686; the local minimum at 7 is −686. Difference = 1372.",
  "hint": "Find both stationary points.",
  "hint2": "The question asks for y-values, not x-values.",
  "difficulty": "Advanced practice",
  "tags": "Differentiation · cubic · stationary values"
 },
 {
  "id": "bank075-MM6-tangent-4",
  "module": "MM6",
  "technique": "Differentiation · tangents · parameter equations",
  "text": "How many distinct tangents to y=x³−21x² pass through (0,686)?",
  "options": [
   "1",
   "2",
   "0",
   "4",
   "3"
  ],
  "answer": 0,
  "solution": "The tangent intercept at a is g(a)=−2a³+21a². Its derivative is −6a(a−7), so g has local minimum 0 at a=0 and local maximum 343 at a=7. Comparing 686 with these extrema gives 1 distinct contact points. A cubic cannot have one tangent touching at two distinct points, since that would require two double roots.",
  "hint": "Express the tangent intercept using f(a)−af′(a).",
  "hint2": "Count distinct roots, not multiplicities.",
  "difficulty": "Advanced practice",
  "tags": "Differentiation · tangents · parameter equations"
 },
 {
  "id": "bank075-MM6-optim-4",
  "module": "MM6",
  "technique": "Optimisation · derivative · constrained area",
  "text": "A rectangle has two vertices on the x-axis and two on y=64−x² above the axis. Its sides are parallel to the axes. If the area is maximal, what is the square of its width?",
  "options": [
   "64",
   "256/3",
   "256",
   "128/3",
   "64/3"
  ],
  "answer": 1,
  "solution": "Let half-width be t>0. Area A=2t(64−t²). Derivative 264−6t²=0, so t²=64/3. Width squared = 4t²=256/3. The endpoint areas vanish and the stationary value is a maximum.",
  "hint": "Symmetry gives the two top corners at ±t.",
  "hint2": "Differentiate the area, not the perimeter.",
  "difficulty": "Advanced practice",
  "tags": "Optimisation · derivative · constrained area"
 },
 {
  "id": "bank075-MM7-area-4",
  "module": "MM7",
  "technique": "Definite integration · area between curves",
  "text": "Find the area enclosed by y=x² and y=7x.",
  "options": [
   "343/2",
   "343/3",
   "343/12",
   "49/6",
   "343/6"
  ],
  "answer": 4,
  "solution": "Intersections are x=0 and x=7; line lies above parabola between them. Integrate 7x−x² from 0 to 7, obtaining 7³/2−7³/3=343/6.",
  "hint": "Find intersection limits first.",
  "hint2": "Subtract lower function from upper.",
  "difficulty": "Advanced practice",
  "tags": "Definite integration · area between curves"
 },
 {
  "id": "bank075-MM7-symmetry-4",
  "module": "MM7",
  "technique": "Integration · odd and even functions · symmetry",
  "text": "Evaluate ∫ from −7 to 7 of (3x⁴−2x³+1) dx.",
  "options": [
   "112917/5",
   "100877/5",
   "100842/5",
   "100912/5",
   "50456/5"
  ],
  "answer": 3,
  "solution": "The odd term integrates to zero over symmetric limits. The even terms give 2[3x⁵/5+x] from 0 to 7, equal to 100912/5.",
  "hint": "Separate the odd and even terms.",
  "hint2": "Double the even integral on the positive half.",
  "difficulty": "Advanced practice",
  "tags": "Integration · odd and even functions · symmetry"
 },
 {
  "id": "bank075-MM7-signed-4",
  "module": "MM7",
  "technique": "Absolute area · signed integral · zero crossings",
  "text": "Find the total area between y=x²−49 and the x-axis from x=0 to x=14.",
  "options": [
   "1372/3",
   "686",
   "2744/3",
   "686/3",
   "343"
  ],
  "answer": 1,
  "solution": "Split at x=7. The first area is ∫(49−x²) = 27³/3. The second is ∫(x²−49) from 7 to 14 = 47³/3. Total is 686.",
  "hint": "The curve changes sign at x=7.",
  "hint2": "Integrate the absolute value in two pieces.",
  "difficulty": "Advanced practice",
  "tags": "Absolute area · signed integral · zero crossings"
 },
 {
  "id": "bank075-MM8-absgraph-4",
  "module": "MM8",
  "technique": "Absolute value graph · intersections · root counting",
  "text": "How many distinct real solutions does |x²−49|=0 have?",
  "options": [
   "2",
   "0",
   "3",
   "4",
   "1"
  ],
  "answer": 0,
  "solution": "Solve x²=49+0 or x²=49−0. Negative values give no real roots, zero gives one, positive gives two; if the two values coincide count only once. Total 2.",
  "hint": "Split into positive and negative cases.",
  "hint2": "Zero gives only one distinct square root.",
  "difficulty": "Advanced practice",
  "tags": "Absolute value graph · intersections · root counting"
 },
 {
  "id": "bank075-MM8-shift-4",
  "module": "MM8",
  "technique": "Graph transformations · horizontal scale · area",
  "text": "The graph y=f(x) encloses area 7 with the x-axis on [1,4], and f(x)≥0 on that interval. Find the area enclosed by y=3f(2x−1) on the corresponding transformed interval.",
  "options": [
   "14/3",
   "7/2",
   "21/2",
   "21",
   "42"
  ],
  "answer": 2,
  "solution": "Horizontal scale is 1/2 and vertical scale is 3. Area scales by 3/2, so area = 21/2.",
  "hint": "Determine the horizontal scale from the argument.",
  "hint2": "Multiply the horizontal and vertical factors.",
  "difficulty": "Advanced practice",
  "tags": "Graph transformations · horizontal scale · area"
 },
 {
  "id": "bank075-MM8-piecewise-4",
  "module": "MM8",
  "technique": "Piecewise graphs · modulus · intersection count",
  "text": "How many distinct real solutions of |x−7|=|2x+7| are there?",
  "options": [
   "2",
   "1",
   "0",
   "4",
   "3"
  ],
  "answer": 0,
  "solution": "Square both sides (equivalent for nonnegative quantities). Factor the difference of squares: (−x−14)(3x)=0. Thus x=0 or x=−14, distinct.",
  "hint": "Both sides are nonnegative, so squaring is reversible.",
  "hint2": "Factor as a difference of squares.",
  "difficulty": "Advanced practice",
  "tags": "Piecewise graphs · modulus · intersection count"
 },
 {
  "id": "bank075-Arg-threshold-4",
  "module": "Arg",
  "technique": "Necessary and sufficient conditions · implication · inequality",
  "text": "For real x, let P be x²>81 and Q be |x|>7. Which description of P as a condition for Q is correct?",
  "options": [
   "Necessary but not sufficient",
   "Necessary and sufficient",
   "The two conditions are both impossible",
   "Neither necessary nor sufficient",
   "Sufficient but not necessary"
  ],
  "answer": 4,
  "solution": "P is equivalent to |x|>9. Compare the nested intervals with Q: |x|>7. P implies Q, but values between the thresholds satisfy Q without P.",
  "hint": "Translate x² into an absolute-value condition.",
  "hint2": "Test both directions separately.",
  "difficulty": "Technique practice",
  "tags": "Necessary and sufficient conditions · implication · inequality"
 },
 {
  "id": "bank075-Arg-negation-4",
  "module": "Arg",
  "technique": "Quantifiers · negation · logic",
  "text": "Which statement is the logical negation of “For every real x>7, there exists a real y such that y²<x” ?",
  "options": [
   "There exists x>7 and a real y with y²≥x.",
   "For every x>7, every real y satisfies y²≥x.",
   "There exists x>7 such that every real y satisfies y²>x.",
   "There exists x>7 such that every real y satisfies y²≥x.",
   "There exists x≤7 such that every real y satisfies y²≥x."
  ],
  "answer": 3,
  "solution": "Negation swaps universal and existential quantifiers, preserves their domains, and replaces the strict inequality by its complement.",
  "hint": "Negate the outer quantifier first.",
  "hint2": "Then negate the inner existential and the inequality.",
  "difficulty": "Technique practice",
  "tags": "Quantifiers · negation · logic"
 },
 {
  "id": "bank075-Arg-contra-4",
  "module": "Arg",
  "technique": "Contrapositive · converse · implication",
  "text": "Which implication is the contrapositive of “If an integer n is divisible by 10, then n is divisible by 5” ?",
  "options": [
   "If n is not divisible by 5, then n is not divisible by 10.",
   "If n is not divisible by 10, then n is not divisible by 5.",
   "If n is divisible by 5, then n is divisible by 10.",
   "If n is not divisible by 5, then n is divisible by 10.",
   "If n is divisible by 10, then n is not divisible by 5."
  ],
  "answer": 0,
  "solution": "The contrapositive of P⇒Q is ¬Q⇒¬P. It is logically equivalent to the original implication.",
  "hint": "Reverse the order and negate both propositions.",
  "hint2": "Do not confuse the contrapositive with the converse.",
  "difficulty": "Technique practice",
  "tags": "Contrapositive · converse · implication"
 },
 {
  "id": "bank075-Prf-bound-4",
  "module": "Prf",
  "technique": "Proof · completing the square · sharp inequality",
  "text": "Find the largest real constant c such that x²−14x+57≥c for all real x.",
  "options": [
   "57",
   "15",
   "9",
   "8",
   "7"
  ],
  "answer": 3,
  "solution": "Complete the square: (x−7)²+8. The square is nonnegative and vanishes at x=7, so 8 is both a valid and sharp bound.",
  "hint": "Complete the square.",
  "hint2": "A sharp bound must be attained.",
  "difficulty": "Technique practice",
  "tags": "Proof · completing the square · sharp inequality"
 },
 {
  "id": "bank075-Prf-divisible-4",
  "module": "Prf",
  "technique": "Proof by divisibility · consecutive integers · modular arithmetic",
  "text": "What is the greatest positive integer that divides (m+7)³−(m+7) for every integer m?",
  "options": [
   "3",
   "6",
   "12",
   "24",
   "2"
  ],
  "answer": 1,
  "solution": "Put t=m+7. Then t³−t=(t−1)t(t+1), a product of three consecutive integers. One is divisible by 3 and at least one by 2, so 6 divides it. Taking t=2 gives exactly 6, proving maximality.",
  "hint": "Factor the expression into consecutive factors.",
  "hint2": "Find one value that rules out larger common divisors.",
  "difficulty": "Technique practice",
  "tags": "Proof by divisibility · consecutive integers · modular arithmetic"
 },
 {
  "id": "bank075-Prf-amgm-4",
  "module": "Prf",
  "technique": "Proof · AM-GM · equality condition",
  "text": "For positive x, which argument correctly proves x+49/x≥14?",
  "options": [
   "Use (x−7)²≥0 and divide by x>0.",
   "Check x=7 and conclude the inequality holds for all x.",
   "Since x>0, assume x≥7.",
   "Use x²−49≥0 for every x>0.",
   "Use (x+7)²≥0 and divide by x>0."
  ],
  "answer": 0,
  "solution": "(x−7)²≥0 expands to x²−14x+49≥0. Divide by positive x and rearrange. Equality holds at x=7.",
  "hint": "Try a perfect square.",
  "hint2": "Division by a positive quantity preserves the inequality.",
  "difficulty": "Technique practice",
  "tags": "Proof · AM-GM · equality condition"
 },
 {
  "id": "bank075-Err-cancel-4",
  "module": "Err",
  "technique": "Invalid proof · division by zero · domain restrictions",
  "text": "A student solves (x−7)(x+8)=0 by dividing by x−7, and concludes x=−8 is the only root. What is the error?",
  "options": [
   "The remaining linear equation has no solutions.",
   "Division assumes x≠7, discarding a valid root.",
   "Both factors must be zero simultaneously.",
   "Dividing by any expression always reverses the equality.",
   "The zero-product rule applies only to positive factors."
  ],
  "answer": 1,
  "solution": "At x=7 the original product is zero but the divisor vanishes. The zero-product rule gives both x=7 and x=−8.",
  "hint": "Check when the divisor is zero.",
  "hint2": "Substitute the discarded value into the original equation.",
  "difficulty": "Technique practice",
  "tags": "Invalid proof · division by zero · domain restrictions"
 },
 {
  "id": "bank075-Err-sqrt-4",
  "module": "Err",
  "technique": "Invalid reasoning · square roots · counterexample",
  "text": "A proof claims √((x−7)²)=x−7 for all real x. Which statement identifies the precise problem?",
  "options": [
   "The equality is valid only for x<7.",
   "The equality fails for x<7; the square root equals |x−7|.",
   "Squaring a real number always preserves its sign.",
   "The square root is undefined for all negative x.",
   "The equality fails only at x=7."
  ],
  "answer": 1,
  "solution": "The principal square root is nonnegative. If x<7, x−7<0 while √((x−7)²)=7−x>0. The claim is valid only for x≥7.",
  "hint": "A principal square root cannot be negative.",
  "hint2": "Find when x−7 is negative.",
  "difficulty": "Technique practice",
  "tags": "Invalid reasoning · square roots · counterexample"
 },
 {
  "id": "bank075-Err-converse-4",
  "module": "Err",
  "technique": "Invalid reasoning · converse · counterexamples",
  "text": "A student argues: if an integer is divisible by 10, it is even. Since 12 is even, it is divisible by 10. Which explanation is correct?",
  "options": [
   "The conclusion follows by definition of an even integer.",
   "Every even integer is divisible by every even integer.",
   "The converse of a true implication need not be true.",
   "The original implication is false.",
   "The contrapositive of every true statement is false."
  ],
  "answer": 2,
  "solution": "The original implication is true, but 12 is not divisible by 10 because 10≥4 and the remainder is 2. This is a counterexample to the converse.",
  "hint": "Identify which implication was used backwards.",
  "hint2": "Test the proposed number by division.",
  "difficulty": "Technique practice",
  "tags": "Invalid reasoning · converse · counterexamples"
 },
 {
  "id": "bank075-M1-round-5",
  "module": "M1",
  "technique": "Average speed · relative motion · round trip",
  "text": "A boat travels 176 km upstream and then 176 km downstream. Its speed in still water is 15 km/h and the current is 7 km/h. Find its average speed in km/h over the round trip.",
  "options": [
   "7",
   "15",
   "88/15",
   "176/15",
   "176"
  ],
  "answer": 3,
  "solution": "Total time = 176/(15−7) + 176/(15+7) = 30 h. Divide total distance 352 by this time: 176/15 km/h.",
  "hint": "Average speed is total distance divided by total time.",
  "hint2": "The upstream and downstream times are not equal.",
  "difficulty": "Technique practice",
  "tags": "Average speed · relative motion · round trip"
 },
 {
  "id": "bank075-M1-tank-5",
  "module": "M1",
  "technique": "Combined rates · work · leak",
  "text": "Two pipes would fill a tank separately in 10 and 20 minutes. A drain would empty a full tank in 30 minutes. The tank begins one quarter full. How many minutes are required to fill it with all three open?",
  "options": [
   "90/7",
   "60/7",
   "45/7",
   "15/2",
   "9"
  ],
  "answer": 2,
  "solution": "Net rate = 1/10+1/20−1/30=7/60 tank/min. Remaining volume is 3/4 tank; time = (3/4)/(7/60) = 45/7.",
  "hint": "Combine rates, not times.",
  "hint2": "Only three quarters of the tank remains.",
  "difficulty": "Technique practice",
  "tags": "Combined rates · work · leak"
 },
 {
  "id": "bank075-M1-scale-5",
  "module": "M1",
  "technique": "Dimensional scaling · surface area · volume",
  "text": "Two similar solid containers have surface areas in the ratio 49:81. The smaller holds 686 cm³. How many cm³ more does the larger hold?",
  "options": [
   "64",
   "448",
   "4",
   "1458",
   "772"
  ],
  "answer": 4,
  "solution": "Linear ratio is 7:9; volume ratio is 343:729. Larger capacity is 1458; difference is 772.",
  "hint": "Square-root the surface-area ratio.",
  "hint2": "Cube the linear ratio.",
  "difficulty": "Technique practice",
  "tags": "Dimensional scaling · surface area · volume"
 },
 {
  "id": "bank075-M2-remainders-5",
  "module": "M2",
  "technique": "Modular arithmetic · divisibility · powers",
  "text": "Find the remainder when 2^52 + 3^53 is divided by 5.",
  "options": [
   "0",
   "1",
   "2",
   "3",
   "4"
  ],
  "answer": 4,
  "solution": "Both bases have fourth power congruent to 1 modulo 5. Reduce the exponents to 0 and 1. The sum has remainder 4.",
  "hint": "Find a repeating cycle modulo 5.",
  "hint2": "Reduce the exponents modulo 4.",
  "difficulty": "Technique practice",
  "tags": "Modular arithmetic · divisibility · powers"
 },
 {
  "id": "bank075-M2-valuation-5",
  "module": "M2",
  "technique": "Prime factorisation · factorial · divisibility",
  "text": "What is the largest integer e for which 12^e divides 60! ?",
  "options": [
   "29",
   "28",
   "26",
   "30",
   "27"
  ],
  "answer": 1,
  "solution": "12=2²×3. Count factors of 2 and 3 in the factorial using floor sums. There are 56 factors of 2 and 28 of 3. The smaller of half the first count rounded down and the second is the answer.",
  "hint": "Factor 12 into primes.",
  "hint2": "Count multiples of p, p², p³ and so on.",
  "difficulty": "Technique practice",
  "tags": "Prime factorisation · factorial · divisibility"
 },
 {
  "id": "bank075-M2-telescoping-5",
  "module": "M2",
  "technique": "Exact fractions · telescoping · cancellation",
  "text": "Evaluate the sum 1/(2×3) + 1/(3×4) + … + 1/(9×10).",
  "options": [
   "3/5",
   "7/18",
   "1/2",
   "1/10",
   "2/5"
  ],
  "answer": 4,
  "solution": "1/[j(j+1)]=1/j−1/(j+1). All interior terms cancel, leaving 1/2−1/10=2/5.",
  "hint": "Use partial fractions on each summand.",
  "hint2": "Track the first and final terms.",
  "difficulty": "Technique practice",
  "tags": "Exact fractions · telescoping · cancellation"
 },
 {
  "id": "bank075-M3-mix-5",
  "module": "M3",
  "technique": "Mixtures · weighted ratios · replacement",
  "text": "A container initially contains 11 litres of pure juice. One third of its contents is removed and replaced with water, and then one quarter of the well-mixed contents is removed and replaced with water. How many litres of original juice remain?",
  "options": [
   "77/12",
   "55/12",
   "11/3",
   "33/4",
   "11/2"
  ],
  "answer": 4,
  "solution": "After the first removal 22/3 L remains. The second removal retains three quarters of that, giving 11×2/3×3/4=11/2 L.",
  "hint": "Track original juice, not total liquid.",
  "hint2": "Multiply retained fractions.",
  "difficulty": "Technique practice",
  "tags": "Mixtures · weighted ratios · replacement"
 },
 {
  "id": "bank075-M3-inverse-5",
  "module": "M3",
  "technique": "Inverse proportion · simultaneous constraints",
  "text": "The quantity y varies directly with x² and inversely with z. If x is multiplied by 7/6 and z by 5/6, what factor multiplies y?",
  "options": [
   "35/36",
   "49/30",
   "7/5",
   "49/36",
   "30/49"
  ],
  "answer": 1,
  "solution": "The ratio is ((7/6)²)/(5/6) = 49/30.",
  "hint": "Use a ratio rather than finding the constant.",
  "hint2": "Remember the square on x.",
  "difficulty": "Technique practice",
  "tags": "Inverse proportion · simultaneous constraints"
 },
 {
  "id": "bank075-M3-share-5",
  "module": "M3",
  "technique": "Ratio · transfer · conservation",
  "text": "A and B share money in the ratio 10:2. A gives B £8, after which they have equal amounts. How much money was shared initially?",
  "options": [
   "16",
   "48",
   "20",
   "12",
   "24"
  ],
  "answer": 4,
  "solution": "Write initial amounts 10t and 2t. Equality after transfer gives (10−2)t=2(10−2), so t=2. Total is 2(10+2)=24.",
  "hint": "A loses exactly what B gains.",
  "hint2": "Use the difference of their starting shares.",
  "difficulty": "Technique practice",
  "tags": "Ratio · transfer · conservation"
 },
 {
  "id": "bank075-M4-symmetric-5",
  "module": "M4",
  "technique": "Symmetric expressions · polynomial identities",
  "text": "Real numbers x and y satisfy x+y=8 and xy=7. Find x⁴+y⁴.",
  "options": [
   "2401",
   "4096",
   "2400",
   "2402",
   "2500"
  ],
  "answer": 3,
  "solution": "x²+y²=(x+y)²−2xy=50. Squaring and subtracting 2x²y² gives 2402.",
  "hint": "First compute x²+y².",
  "hint2": "Square that sum and remove the cross term.",
  "difficulty": "Technique practice",
  "tags": "Symmetric expressions · polynomial identities"
 },
 {
  "id": "bank075-M4-radical-5",
  "module": "M4",
  "technique": "Radical equations · extraneous roots",
  "text": "How many distinct real solutions does √(x+14) = x+8 have?",
  "options": [
   "2",
   "1",
   "0",
   "4",
   "3"
  ],
  "answer": 1,
  "solution": "Let t=x+8≥0. Squaring gives t²−t+(-6)=0. The constant is negative, so the roots have opposite signs; exactly one is admissible.",
  "hint": "The right side must be nonnegative.",
  "hint2": "Square, then check candidates.",
  "difficulty": "Technique practice",
  "tags": "Radical equations · extraneous roots"
 },
 {
  "id": "bank075-M4-absolute-5",
  "module": "M4",
  "technique": "Absolute value · piecewise linear inequalities",
  "text": "Find the length of the set of real x satisfying |x−8|+|x+8|≤26.",
  "options": [
   "10",
   "16",
   "42",
   "13",
   "26"
  ],
  "answer": 4,
  "solution": "Between −8 and 8, the sum is 16; outside, it is 2|x|. Thus |x|≤13, giving length 26.",
  "hint": "Split at the two absolute-value breakpoints.",
  "hint2": "Outside the central interval the sum is 2|x|.",
  "difficulty": "Technique practice",
  "tags": "Absolute value · piecewise linear inequalities"
 },
 {
  "id": "bank075-M5-projection-5",
  "module": "M5",
  "technique": "Vectors · perpendicular projection · distance",
  "text": "Find the squared distance from the point (8,0) to the line y=2x.",
  "options": [
   "64",
   "64/5",
   "256/5",
   "256",
   "256/3"
  ],
  "answer": 2,
  "solution": "The line is 2x−y=0. The squared distance is (2×8)²/(2²+1²)=256/5. Alternatively project onto a normal vector (2,−1).",
  "hint": "Use a normal to the line.",
  "hint2": "Squared distance avoids a square root.",
  "difficulty": "Technique practice",
  "tags": "Vectors · perpendicular projection · distance"
 },
 {
  "id": "bank075-M5-similar-5",
  "module": "M5",
  "technique": "Similar triangles · area ratio · geometry",
  "text": "In triangle ABC, D lies on AB with AD:DB=2:9. The line through D parallel to BC meets AC at E. Find the ratio of area ADE to area DBCE, expressed as a fraction.",
  "options": [
   "4/121",
   "2/11",
   "4/81",
   "4/117",
   "2/9"
  ],
  "answer": 3,
  "solution": "Linear ratio AD/AB=2/11; area fraction of ABC is 4/121. Divide this by the remaining fraction to get 4/117.",
  "hint": "Similarity gives a linear scale factor.",
  "hint2": "Compare the small triangle to the remainder, not the whole.",
  "difficulty": "Technique practice",
  "tags": "Similar triangles · area ratio · geometry"
 },
 {
  "id": "bank075-M5-dot-5",
  "module": "M5",
  "technique": "Vector geometry · dot product · perpendicularity",
  "text": "Vectors u=(8,2) and v=(3,t) are perpendicular. Find |u+v|².",
  "options": [
   "144",
   "77",
   "212",
   "121",
   "221"
  ],
  "answer": 4,
  "solution": "u·v=3×8+2t=0, so t=−24/2. Hence |u+v|²=(8+3)²+(2−24/2)²=221.",
  "hint": "A zero dot product means perpendicular.",
  "hint2": "Use Pythagoras or compute the squared components.",
  "difficulty": "Technique practice",
  "tags": "Vector geometry · dot product · perpendicularity"
 },
 {
  "id": "bank075-M6-merge-5",
  "module": "M6",
  "technique": "Combined mean · weighted average · statistics",
  "text": "A group of 10 students has mean score 20. A second group of 12 students has mean score 30. Removing one student from the combined group leaves mean 21. What was the removed score?",
  "options": [
   "119",
   "118",
   "117",
   "120",
   "121"
  ],
  "answer": 0,
  "solution": "Combined total is 560. The remaining 21 students have total 441. Their difference is 119.",
  "hint": "Convert each mean into a total.",
  "hint2": "Subtract the new total from the old total.",
  "difficulty": "Technique practice",
  "tags": "Combined mean · weighted average · statistics"
 },
 {
  "id": "bank075-M6-variance-5",
  "module": "M6",
  "technique": "Variance · affine transformation · statistics",
  "text": "A dataset has mean 9 and variance 11. Every value x is transformed to y=−3x+13. Find E(y²) for the transformed data.",
  "options": [
   "740",
   "229",
   "196",
   "99",
   "295"
  ],
  "answer": 4,
  "solution": "New mean is −3(9)+13=-14; new variance is 9(11). Since E(y²)=Var(y)+E(y)², the result is 295.",
  "hint": "Variance scales with the square of the multiplier.",
  "hint2": "Use the second-moment identity.",
  "difficulty": "Technique practice",
  "tags": "Variance · affine transformation · statistics"
 },
 {
  "id": "bank075-M6-missing-5",
  "module": "M6",
  "technique": "Mean · variance · missing data",
  "text": "Five values are 1, 3, 10, x, y. Their mean is 10, and x−y=2. Find xy.",
  "options": [
   "322",
   "323",
   "321",
   "325",
   "324"
  ],
  "answer": 1,
  "solution": "x+y=5(10)−(1+3+10)=36. Then 4xy=(x+y)²−(x−y)², giving 323.",
  "hint": "Use the total implied by the mean.",
  "hint2": "Use a difference of squares.",
  "difficulty": "Technique practice",
  "tags": "Mean · variance · missing data"
 },
 {
  "id": "bank075-M7-cond-5",
  "module": "M7",
  "technique": "Conditional probability · combinations · hypergeometric",
  "text": "A bag contains 9 red and 8 blue counters. Three are selected without replacement. Given that at least one is red, find the probability exactly two are red.",
  "options": [
   "9/17",
   "6/13",
   "7/52",
   "3/26",
   "36/85"
  ],
  "answer": 1,
  "solution": "Favourable selections: C(9,2)×8=288. Conditional sample space: C(17,3)−C(8,3)=624. Divide to get 6/13.",
  "hint": "Use unordered selections.",
  "hint2": "Remove the all-blue selections from the denominator.",
  "difficulty": "Advanced practice",
  "tags": "Conditional probability · combinations · hypergeometric"
 },
 {
  "id": "bank075-M7-parity-5",
  "module": "M7",
  "technique": "Conditional probability · combinatorics · parity · complementary counting",
  "text": "Three distinct integers are chosen from 1 to 18. Given that their sum is even, find the probability that all three are even.",
  "options": [
   "1/4",
   "7/68",
   "7/34",
   "1/8",
   "1/2"
  ],
  "answer": 2,
  "solution": "Even sum requires zero or two odd integers. Count C(9,3) all-even triples and 9×C(9,2) with two odds. The ratio is 7/34.",
  "hint": "Classify the parity patterns.",
  "hint2": "Condition on even sum before taking the ratio.",
  "difficulty": "Advanced practice",
  "tags": "Conditional probability · combinatorics · parity · complementary counting"
 },
 {
  "id": "bank075-M7-arrange-5",
  "module": "M7",
  "technique": "Conditional probability · permutations · restrictions · complementary counting",
  "text": "10 distinct books are arranged on a shelf. Given that books A and B are not adjacent, what is the probability that book C is immediately next to A?",
  "options": [
   "2/9",
   "1/10",
   "1/5",
   "1/4",
   "1/9"
  ],
  "answer": 0,
  "solution": "Allowed arrangements: (10−2)(9)!. The C,A adjacent arrangements number 2(9)!, of which 2(8)! have A between B and C. Their difference is 2(10−2)(8)!. Divide by the allowed count to obtain 2/9.",
  "hint": "Treat adjacent books as a block.",
  "hint2": "Subtract the arrangements with A between B and C.",
  "difficulty": "Advanced practice",
  "tags": "Conditional probability · permutations · restrictions · complementary counting"
 },
 {
  "id": "bank075-MM1-reciprocal-5",
  "module": "MM1",
  "technique": "Quartic · reciprocal polynomial · root counting",
  "text": "How many distinct real roots does x⁴−(13)x³+(32)x²−(13)x+1=0 have?",
  "options": [
   "4",
   "2",
   "1",
   "0",
   "3"
  ],
  "answer": 0,
  "solution": "Let t=x+1/x. The transformed quadratic has roots 3 and 10. Each t outside [−2,2] gives two distinct x; each endpoint gives one, and interior values give none. Total 4.",
  "hint": "Use the reciprocal symmetry.",
  "hint2": "Treat t=2 separately.",
  "difficulty": "Advanced practice",
  "tags": "Quartic · reciprocal polynomial · root counting"
 },
 {
  "id": "bank075-MM1-range-5",
  "module": "MM1",
  "technique": "Rational function · discriminant · maximum",
  "text": "Find the maximum of f(x)=(x²+16x+1)/(x²+1) for real x.",
  "options": [
   "17",
   "8",
   "-7",
   "9",
   "16"
  ],
  "answer": 3,
  "solution": "f(x)=1+16x/(x²+1). Since (x−1)²≥0, 2x/(x²+1)≤1, with equality at x=1. Maximum = 9.",
  "hint": "Separate the constant term.",
  "hint2": "Use (x−1)²≥0.",
  "difficulty": "Advanced practice",
  "tags": "Rational function · discriminant · maximum"
 },
 {
  "id": "bank075-MM1-compose-5",
  "module": "MM1",
  "technique": "Composite functions · inverse · quadratic roots",
  "text": "Let f(x)=x²−8. How many distinct real x satisfy f(f(x))=0?",
  "options": [
   "1",
   "2",
   "3",
   "4",
   "0"
  ],
  "answer": 3,
  "solution": "f(x)=±√8. Hence x²=8±√8. Both values are strictly positive and distinct, giving four roots.",
  "hint": "Solve the outer function first.",
  "hint2": "Check both resulting values for x².",
  "difficulty": "Advanced practice",
  "tags": "Composite functions · inverse · quadratic roots"
 },
 {
  "id": "bank075-MM2-gp-5",
  "module": "MM2",
  "technique": "Geometric progression · simultaneous sums",
  "text": "A geometric progression has positive terms. Its first two terms sum to 36 and its next two terms sum to 324. Find the fifth term.",
  "options": [
   "81",
   "243",
   "729",
   "972",
   "2187"
  ],
  "answer": 2,
  "solution": "Ratio of the two sums is r²=9, and positivity gives r=3. First term is 9; fifth is 9×3⁴=729.",
  "hint": "Compare the two sums without expanding them.",
  "hint2": "Positivity fixes the sign of the common ratio.",
  "difficulty": "Advanced practice",
  "tags": "Geometric progression · simultaneous sums"
 },
 {
  "id": "bank075-MM2-ap-5",
  "module": "MM2",
  "technique": "Arithmetic progression · sums · symmetry",
  "text": "An arithmetic progression has sum of its first 9 terms equal to 90 and sum of its first 18 terms equal to 342. Find its 27th term.",
  "options": [
   "36",
   "52",
   "27",
   "54",
   "56"
  ],
  "answer": 3,
  "solution": "The average of first 9 terms is 10; for first 18 it is 19. Their difference equals (9/2)d, so d=2. From a+(9−1)= 10, a=2. Term 27= 54.",
  "hint": "Write each average in terms of a and d.",
  "hint2": "Subtract to eliminate a.",
  "difficulty": "Advanced practice",
  "tags": "Arithmetic progression · sums · symmetry"
 },
 {
  "id": "bank075-MM2-infinite-5",
  "module": "MM2",
  "technique": "Infinite geometric series · even and odd indexed terms",
  "text": "A positive convergent geometric series has total 100 and its even-indexed terms sum to 10. Find its first term.",
  "options": [
   "90",
   "80/9",
   "100",
   "800/9",
   "100/9"
  ],
  "answer": 3,
  "solution": "Even-indexed sum / total = r/(1+r) = 1/10; hence r=1/9. First term is total ×(1−r)=800/9.",
  "hint": "Split the series into odd and even index terms.",
  "hint2": "The even sum is r times the odd sum.",
  "difficulty": "Advanced practice",
  "tags": "Infinite geometric series · even and odd indexed terms"
 },
 {
  "id": "bank075-MM3-chord-5",
  "module": "MM3",
  "technique": "Circle · chord · perpendicular bisector",
  "text": "The circle x²+y²=85 meets the vertical line x=9 at two points. A second chord parallel to this one has twice its length. Find the squared distance of the second chord from the origin.",
  "options": [
   "81",
   "69",
   "77",
   "85",
   "65"
  ],
  "answer": 1,
  "solution": "First half-length is 2; second half-length is 4. Distance squared = 85−16=69.",
  "hint": "Use the right triangle from the centre to the midpoint.",
  "hint2": "Doubling chord length doubles its half-length.",
  "difficulty": "Advanced practice",
  "tags": "Circle · chord · perpendicular bisector"
 },
 {
  "id": "bank075-MM3-tangent-5",
  "module": "MM3",
  "technique": "Circle · tangent · distance to line",
  "text": "The line 3x+4y=c is tangent to the circle (x−8)²+(y−2)²=64. Find the product of the two possible values of c.",
  "options": [
   "-576",
   "2624",
   "1024",
   "1600",
   "32"
  ],
  "answer": 0,
  "solution": "Distance from centre (8,2) to line equals radius 8. Thus |3(8)+8−c|=5(8), giving c=32±40. Product is -576.",
  "hint": "Distance from centre to tangent equals radius.",
  "hint2": "Use a difference of squares.",
  "difficulty": "Advanced practice",
  "tags": "Circle · tangent · distance to line"
 },
 {
  "id": "bank075-MM3-intersect-5",
  "module": "MM3",
  "technique": "Parabola · line · intersection separation",
  "text": "The line y=18x−c intersects y=x² at two points whose x-coordinates differ by 6. Find c.",
  "options": [
   "72",
   "75",
   "81",
   "90",
   "78"
  ],
  "answer": 0,
  "solution": "Intersection equation x²−18x+c=0 has roots 9±3. Their product is 72.",
  "hint": "The midpoint of the roots is fixed by their sum.",
  "hint2": "Use the product of the roots.",
  "difficulty": "Advanced practice",
  "tags": "Parabola · line · intersection separation"
 },
 {
  "id": "bank075-MM4-count-5",
  "module": "MM4",
  "technique": "Trigonometric equations · periodicity · root counting",
  "text": "How many distinct solutions of sin(8x)=1/2 lie in 0≤x<2π?",
  "options": [
   "16",
   "15",
   "17",
   "32",
   "8"
  ],
  "answer": 0,
  "solution": "As x runs over [0,2π), 8x runs over 8 complete periods. Each contains two solutions, so the total is 16.",
  "hint": "Change variables to the entire angle.",
  "hint2": "Count solutions in a single period.",
  "difficulty": "Advanced practice",
  "tags": "Trigonometric equations · periodicity · root counting"
 },
 {
  "id": "bank075-MM4-identity-5",
  "module": "MM4",
  "technique": "Trigonometric identities · exact values · double angle",
  "text": "If sin θ+cos θ=9/8 and θ is real, find sin 2θ.",
  "options": [
   "64/81",
   "9/8",
   "1/4",
   "17/64",
   "81/64"
  ],
  "answer": 3,
  "solution": "Square the given equation: sin²θ+cos²θ+2sinθcosθ=1+sin2θ. Subtract 1 to get 17/64.",
  "hint": "Square the sum.",
  "hint2": "Recognise the double-angle identity.",
  "difficulty": "Advanced practice",
  "tags": "Trigonometric identities · exact values · double angle"
 },
 {
  "id": "bank075-MM4-range-5",
  "module": "MM4",
  "technique": "Trigonometric optimisation · amplitude · double angle",
  "text": "Find the maximum of 8sin²x+12cos²x+6sin x cos x for real x.",
  "options": [
   "10+5",
   "12+√13",
   "10+√13",
   "8+√13",
   "10+√5"
  ],
  "answer": 2,
  "solution": "Use double-angle identities to obtain 10+2cos2x+3sin2x. The sinusoidal amplitude is √(2²+3²)=√13, attained for a suitable angle.",
  "hint": "Rewrite using cos2x and sin2x.",
  "hint2": "The maximum of A cos t+B sin t is √(A²+B²).",
  "difficulty": "Advanced practice",
  "tags": "Trigonometric optimisation · amplitude · double angle"
 },
 {
  "id": "bank075-MM5-exp-5",
  "module": "MM5",
  "technique": "Exponential equations · substitution · product of roots",
  "text": "Let x and y be the two real solutions of 4^t−(768)2^t+131072=0. Find x+y.",
  "options": [
   "18",
   "17",
   "9",
   "16",
   "8"
  ],
  "answer": 1,
  "solution": "Put u=2^t>0. The quadratic roots are 256 and 512. Thus t=8 or 9; their sum is 17.",
  "hint": "Substitute u=2^t.",
  "hint2": "Use the product or factor the quadratic.",
  "difficulty": "Advanced practice",
  "tags": "Exponential equations · substitution · product of roots"
 },
 {
  "id": "bank075-MM5-logs-5",
  "module": "MM5",
  "technique": "Logarithms · domain restrictions · quadratic",
  "text": "Solve log₂(x−1)+log₂(x+1)=log₂(63).",
  "options": [
   "64",
   "7",
   "-8",
   "8",
   "9"
  ],
  "answer": 3,
  "solution": "Domain x>1. Combine logarithms to obtain x²−1=63. Candidates ±8; only the positive candidate is in the domain.",
  "hint": "Find the common logarithm domain first.",
  "hint2": "Combine the logarithms before solving.",
  "difficulty": "Advanced practice",
  "tags": "Logarithms · domain restrictions · quadratic"
 },
 {
  "id": "bank075-MM5-bases-5",
  "module": "MM5",
  "technique": "Change of base · logarithmic identities",
  "text": "If log₂ a=8 and logₐ b=9, find log_b(8a).",
  "options": [
   "8/9",
   "1/24",
   "11/9",
   "72/11",
   "11/72"
  ],
  "answer": 4,
  "solution": "log₂ b=8(9); log₂(8a)=3+8. Change base gives 11/72.",
  "hint": "Convert both logarithms to base 2.",
  "hint2": "Use log of a product.",
  "difficulty": "Advanced practice",
  "tags": "Change of base · logarithmic identities"
 },
 {
  "id": "bank075-MM6-stationary-5",
  "module": "MM6",
  "technique": "Differentiation · cubic · stationary values",
  "text": "For f(x)=x³−192x, find the difference between the local maximum and local minimum values.",
  "options": [
   "512",
   "1024",
   "2048",
   "256",
   "16"
  ],
  "answer": 2,
  "solution": "f′(x)=3(x²−64), zero at ±8. The local maximum at −8 is 1024; the local minimum at 8 is −1024. Difference = 2048.",
  "hint": "Find both stationary points.",
  "hint2": "The question asks for y-values, not x-values.",
  "difficulty": "Advanced practice",
  "tags": "Differentiation · cubic · stationary values"
 },
 {
  "id": "bank075-MM6-tangent-5",
  "module": "MM6",
  "technique": "Differentiation · tangents · parameter equations",
  "text": "How many distinct tangents to y=x³−24x² pass through (0,512)?",
  "options": [
   "4",
   "0",
   "3",
   "1",
   "2"
  ],
  "answer": 4,
  "solution": "The tangent intercept at a is g(a)=−2a³+24a². Its derivative is −6a(a−8), so g has local minimum 0 at a=0 and local maximum 512 at a=8. Comparing 512 with these extrema gives 2 distinct contact points. A cubic cannot have one tangent touching at two distinct points, since that would require two double roots.",
  "hint": "Express the tangent intercept using f(a)−af′(a).",
  "hint2": "Count distinct roots, not multiplicities.",
  "difficulty": "Advanced practice",
  "tags": "Differentiation · tangents · parameter equations"
 },
 {
  "id": "bank075-MM6-optim-5",
  "module": "MM6",
  "technique": "Optimisation · derivative · constrained area",
  "text": "A rectangle has two vertices on the x-axis and two on y=81−x² above the axis. Its sides are parallel to the axes. If the area is maximal, what is the square of its width?",
  "options": [
   "54",
   "27",
   "81",
   "324",
   "108"
  ],
  "answer": 4,
  "solution": "Let half-width be t>0. Area A=2t(81−t²). Derivative 281−6t²=0, so t²=81/3. Width squared = 4t²=108. The endpoint areas vanish and the stationary value is a maximum.",
  "hint": "Symmetry gives the two top corners at ±t.",
  "hint2": "Differentiate the area, not the perimeter.",
  "difficulty": "Advanced practice",
  "tags": "Optimisation · derivative · constrained area"
 },
 {
  "id": "bank075-MM7-area-5",
  "module": "MM7",
  "technique": "Definite integration · area between curves",
  "text": "Find the area enclosed by y=x² and y=8x.",
  "options": [
   "32/3",
   "256/3",
   "256",
   "512/3",
   "128/3"
  ],
  "answer": 1,
  "solution": "Intersections are x=0 and x=8; line lies above parabola between them. Integrate 8x−x² from 0 to 8, obtaining 8³/2−8³/3=256/3.",
  "hint": "Find intersection limits first.",
  "hint2": "Subtract lower function from upper.",
  "difficulty": "Advanced practice",
  "tags": "Definite integration · area between curves"
 },
 {
  "id": "bank075-MM7-symmetry-5",
  "module": "MM7",
  "technique": "Integration · odd and even functions · symmetry",
  "text": "Evaluate ∫ from −8 to 8 of (3x⁴−2x³+1) dx.",
  "options": [
   "196688/5",
   "196608/5",
   "196648/5",
   "98344/5",
   "217168/5"
  ],
  "answer": 0,
  "solution": "The odd term integrates to zero over symmetric limits. The even terms give 2[3x⁵/5+x] from 0 to 8, equal to 196688/5.",
  "hint": "Separate the odd and even terms.",
  "hint2": "Double the even integral on the positive half.",
  "difficulty": "Advanced practice",
  "tags": "Integration · odd and even functions · symmetry"
 },
 {
  "id": "bank075-MM7-signed-5",
  "module": "MM7",
  "technique": "Absolute area · signed integral · zero crossings",
  "text": "Find the total area between y=x²−64 and the x-axis from x=0 to x=16.",
  "options": [
   "512",
   "4096/3",
   "1024",
   "1024/3",
   "2048/3"
  ],
  "answer": 2,
  "solution": "Split at x=8. The first area is ∫(64−x²) = 28³/3. The second is ∫(x²−64) from 8 to 16 = 48³/3. Total is 1024.",
  "hint": "The curve changes sign at x=8.",
  "hint2": "Integrate the absolute value in two pieces.",
  "difficulty": "Advanced practice",
  "tags": "Absolute area · signed integral · zero crossings"
 },
 {
  "id": "bank075-MM8-absgraph-5",
  "module": "MM8",
  "technique": "Absolute value graph · intersections · root counting",
  "text": "How many distinct real solutions does |x²−64|=62 have?",
  "options": [
   "4",
   "0",
   "2",
   "1",
   "3"
  ],
  "answer": 0,
  "solution": "Solve x²=64+62 or x²=64−62. Negative values give no real roots, zero gives one, positive gives two; if the two values coincide count only once. Total 4.",
  "hint": "Split into positive and negative cases.",
  "hint2": "Zero gives only one distinct square root.",
  "difficulty": "Advanced practice",
  "tags": "Absolute value graph · intersections · root counting"
 },
 {
  "id": "bank075-MM8-shift-5",
  "module": "MM8",
  "technique": "Graph transformations · horizontal scale · area",
  "text": "The graph y=f(x) encloses area 8 with the x-axis on [1,4], and f(x)≥0 on that interval. Find the area enclosed by y=3f(2x−1) on the corresponding transformed interval.",
  "options": [
   "4",
   "16/3",
   "24",
   "12",
   "48"
  ],
  "answer": 3,
  "solution": "Horizontal scale is 1/2 and vertical scale is 3. Area scales by 3/2, so area = 12.",
  "hint": "Determine the horizontal scale from the argument.",
  "hint2": "Multiply the horizontal and vertical factors.",
  "difficulty": "Advanced practice",
  "tags": "Graph transformations · horizontal scale · area"
 },
 {
  "id": "bank075-MM8-piecewise-5",
  "module": "MM8",
  "technique": "Piecewise graphs · modulus · intersection count",
  "text": "How many distinct real solutions of |x−8|=|2x+8| are there?",
  "options": [
   "2",
   "0",
   "3",
   "4",
   "1"
  ],
  "answer": 0,
  "solution": "Square both sides (equivalent for nonnegative quantities). Factor the difference of squares: (−x−16)(3x)=0. Thus x=0 or x=−16, distinct.",
  "hint": "Both sides are nonnegative, so squaring is reversible.",
  "hint2": "Factor as a difference of squares.",
  "difficulty": "Advanced practice",
  "tags": "Piecewise graphs · modulus · intersection count"
 },
 {
  "id": "bank075-Arg-threshold-5",
  "module": "Arg",
  "technique": "Necessary and sufficient conditions · implication · inequality",
  "text": "For real x, let P be x²>64 and Q be |x|>10. Which description of P as a condition for Q is correct?",
  "options": [
   "The two conditions are both impossible",
   "Sufficient but not necessary",
   "Necessary and sufficient",
   "Neither necessary nor sufficient",
   "Necessary but not sufficient"
  ],
  "answer": 4,
  "solution": "P is equivalent to |x|>8. Compare the nested intervals with Q: |x|>10. Q implies P, but values between the thresholds satisfy P without Q.",
  "hint": "Translate x² into an absolute-value condition.",
  "hint2": "Test both directions separately.",
  "difficulty": "Technique practice",
  "tags": "Necessary and sufficient conditions · implication · inequality"
 },
 {
  "id": "bank075-Arg-negation-5",
  "module": "Arg",
  "technique": "Quantifiers · negation · logic",
  "text": "Which statement is the logical negation of “For every real x>8, there exists a real y such that y²<x” ?",
  "options": [
   "For every x>8, every real y satisfies y²≥x.",
   "There exists x>8 such that every real y satisfies y²≥x.",
   "There exists x>8 such that every real y satisfies y²>x.",
   "There exists x≤8 such that every real y satisfies y²≥x.",
   "There exists x>8 and a real y with y²≥x."
  ],
  "answer": 1,
  "solution": "Negation swaps universal and existential quantifiers, preserves their domains, and replaces the strict inequality by its complement.",
  "hint": "Negate the outer quantifier first.",
  "hint2": "Then negate the inner existential and the inequality.",
  "difficulty": "Technique practice",
  "tags": "Quantifiers · negation · logic"
 },
 {
  "id": "bank075-Arg-contra-5",
  "module": "Arg",
  "technique": "Contrapositive · converse · implication",
  "text": "Which implication is the contrapositive of “If an integer n is divisible by 12, then n is divisible by 6” ?",
  "options": [
   "If n is divisible by 12, then n is not divisible by 6.",
   "If n is divisible by 6, then n is divisible by 12.",
   "If n is not divisible by 6, then n is divisible by 12.",
   "If n is not divisible by 12, then n is not divisible by 6.",
   "If n is not divisible by 6, then n is not divisible by 12."
  ],
  "answer": 4,
  "solution": "The contrapositive of P⇒Q is ¬Q⇒¬P. It is logically equivalent to the original implication.",
  "hint": "Reverse the order and negate both propositions.",
  "hint2": "Do not confuse the contrapositive with the converse.",
  "difficulty": "Technique practice",
  "tags": "Contrapositive · converse · implication"
 },
 {
  "id": "bank075-Prf-bound-5",
  "module": "Prf",
  "technique": "Proof · completing the square · sharp inequality",
  "text": "Find the largest real constant c such that x²−16x+73≥c for all real x.",
  "options": [
   "17",
   "9",
   "10",
   "73",
   "8"
  ],
  "answer": 1,
  "solution": "Complete the square: (x−8)²+9. The square is nonnegative and vanishes at x=8, so 9 is both a valid and sharp bound.",
  "hint": "Complete the square.",
  "hint2": "A sharp bound must be attained.",
  "difficulty": "Technique practice",
  "tags": "Proof · completing the square · sharp inequality"
 },
 {
  "id": "bank075-Prf-divisible-5",
  "module": "Prf",
  "technique": "Proof by divisibility · consecutive integers · modular arithmetic",
  "text": "What is the greatest positive integer that divides (m+8)³−(m+8) for every integer m?",
  "options": [
   "2",
   "6",
   "12",
   "24",
   "3"
  ],
  "answer": 1,
  "solution": "Put t=m+8. Then t³−t=(t−1)t(t+1), a product of three consecutive integers. One is divisible by 3 and at least one by 2, so 6 divides it. Taking t=2 gives exactly 6, proving maximality.",
  "hint": "Factor the expression into consecutive factors.",
  "hint2": "Find one value that rules out larger common divisors.",
  "difficulty": "Technique practice",
  "tags": "Proof by divisibility · consecutive integers · modular arithmetic"
 },
 {
  "id": "bank075-Prf-amgm-5",
  "module": "Prf",
  "technique": "Proof · AM-GM · equality condition",
  "text": "For positive x, which argument correctly proves x+64/x≥16?",
  "options": [
   "Since x>0, assume x≥8.",
   "Use x²−64≥0 for every x>0.",
   "Check x=8 and conclude the inequality holds for all x.",
   "Use (x+8)²≥0 and divide by x>0.",
   "Use (x−8)²≥0 and divide by x>0."
  ],
  "answer": 4,
  "solution": "(x−8)²≥0 expands to x²−16x+64≥0. Divide by positive x and rearrange. Equality holds at x=8.",
  "hint": "Try a perfect square.",
  "hint2": "Division by a positive quantity preserves the inequality.",
  "difficulty": "Technique practice",
  "tags": "Proof · AM-GM · equality condition"
 },
 {
  "id": "bank075-Err-cancel-5",
  "module": "Err",
  "technique": "Invalid proof · division by zero · domain restrictions",
  "text": "A student solves (x−8)(x+9)=0 by dividing by x−8, and concludes x=−9 is the only root. What is the error?",
  "options": [
   "The zero-product rule applies only to positive factors.",
   "Dividing by any expression always reverses the equality.",
   "Division assumes x≠8, discarding a valid root.",
   "Both factors must be zero simultaneously.",
   "The remaining linear equation has no solutions."
  ],
  "answer": 2,
  "solution": "At x=8 the original product is zero but the divisor vanishes. The zero-product rule gives both x=8 and x=−9.",
  "hint": "Check when the divisor is zero.",
  "hint2": "Substitute the discarded value into the original equation.",
  "difficulty": "Technique practice",
  "tags": "Invalid proof · division by zero · domain restrictions"
 },
 {
  "id": "bank075-Err-sqrt-5",
  "module": "Err",
  "technique": "Invalid reasoning · square roots · counterexample",
  "text": "A proof claims √((x−8)²)=x−8 for all real x. Which statement identifies the precise problem?",
  "options": [
   "The equality fails only at x=8.",
   "Squaring a real number always preserves its sign.",
   "The equality fails for x<8; the square root equals |x−8|.",
   "The square root is undefined for all negative x.",
   "The equality is valid only for x<8."
  ],
  "answer": 2,
  "solution": "The principal square root is nonnegative. If x<8, x−8<0 while √((x−8)²)=8−x>0. The claim is valid only for x≥8.",
  "hint": "A principal square root cannot be negative.",
  "hint2": "Find when x−8 is negative.",
  "difficulty": "Technique practice",
  "tags": "Invalid reasoning · square roots · counterexample"
 },
 {
  "id": "bank075-Err-converse-5",
  "module": "Err",
  "technique": "Invalid reasoning · converse · counterexamples",
  "text": "A student argues: if an integer is divisible by 12, it is even. Since 14 is even, it is divisible by 12. Which explanation is correct?",
  "options": [
   "The contrapositive of every true statement is false.",
   "The conclusion follows by definition of an even integer.",
   "The original implication is false.",
   "The converse of a true implication need not be true.",
   "Every even integer is divisible by every even integer."
  ],
  "answer": 3,
  "solution": "The original implication is true, but 14 is not divisible by 12 because 12≥4 and the remainder is 2. This is a counterexample to the converse.",
  "hint": "Identify which implication was used backwards.",
  "hint2": "Test the proposed number by division.",
  "difficulty": "Technique practice",
  "tags": "Invalid reasoning · converse · counterexamples"
 },
 {
  "id": "bank075-M1-round-6",
  "module": "M1",
  "technique": "Average speed · relative motion · round trip",
  "text": "A boat travels 225 km upstream and then 225 km downstream. Its speed in still water is 17 km/h and the current is 8 km/h. Find its average speed in km/h over the round trip.",
  "options": [
   "225",
   "8",
   "17",
   "225/17",
   "225/34"
  ],
  "answer": 3,
  "solution": "Total time = 225/(17−8) + 225/(17+8) = 34 h. Divide total distance 450 by this time: 225/17 km/h.",
  "hint": "Average speed is total distance divided by total time.",
  "hint2": "The upstream and downstream times are not equal.",
  "difficulty": "Technique practice",
  "tags": "Average speed · relative motion · round trip"
 },
 {
  "id": "bank075-M1-tank-6",
  "module": "M1",
  "technique": "Combined rates · work · leak",
  "text": "Two pipes would fill a tank separately in 11 and 22 minutes. A drain would empty a full tank in 33 minutes. The tank begins one quarter full. How many minutes are required to fill it with all three open?",
  "options": [
   "99/14",
   "66/7",
   "33/4",
   "99/10",
   "99/7"
  ],
  "answer": 0,
  "solution": "Net rate = 1/11+1/22−1/33=7/66 tank/min. Remaining volume is 3/4 tank; time = (3/4)/(7/66) = 99/14.",
  "hint": "Combine rates, not times.",
  "hint2": "Only three quarters of the tank remains.",
  "difficulty": "Technique practice",
  "tags": "Combined rates · work · leak"
 },
 {
  "id": "bank075-M1-scale-6",
  "module": "M1",
  "technique": "Dimensional scaling · surface area · volume",
  "text": "Two similar solid containers have surface areas in the ratio 64:100. The smaller holds 1024 cm³. How many cm³ more does the larger hold?",
  "options": [
   "576",
   "72",
   "2000",
   "976",
   "4"
  ],
  "answer": 3,
  "solution": "Linear ratio is 8:10; volume ratio is 512:1000. Larger capacity is 2000; difference is 976.",
  "hint": "Square-root the surface-area ratio.",
  "hint2": "Cube the linear ratio.",
  "difficulty": "Technique practice",
  "tags": "Dimensional scaling · surface area · volume"
 },
 {
  "id": "bank075-M2-remainders-6",
  "module": "M2",
  "technique": "Modular arithmetic · divisibility · powers",
  "text": "Find the remainder when 2^61 + 3^62 is divided by 5.",
  "options": [
   "0",
   "1",
   "2",
   "3",
   "4"
  ],
  "answer": 1,
  "solution": "Both bases have fourth power congruent to 1 modulo 5. Reduce the exponents to 1 and 2. The sum has remainder 1.",
  "hint": "Find a repeating cycle modulo 5.",
  "hint2": "Reduce the exponents modulo 4.",
  "difficulty": "Technique practice",
  "tags": "Modular arithmetic · divisibility · powers"
 },
 {
  "id": "bank075-M2-valuation-6",
  "module": "M2",
  "technique": "Prime factorisation · factorial · divisibility",
  "text": "What is the largest integer e for which 12^e divides 66! ?",
  "options": [
   "33",
   "30",
   "31",
   "32",
   "29"
  ],
  "answer": 2,
  "solution": "12=2²×3. Count factors of 2 and 3 in the factorial using floor sums. There are 64 factors of 2 and 31 of 3. The smaller of half the first count rounded down and the second is the answer.",
  "hint": "Factor 12 into primes.",
  "hint2": "Count multiples of p, p², p³ and so on.",
  "difficulty": "Technique practice",
  "tags": "Prime factorisation · factorial · divisibility"
 },
 {
  "id": "bank075-M2-telescoping-6",
  "module": "M2",
  "technique": "Exact fractions · telescoping · cancellation",
  "text": "Evaluate the sum 1/(2×3) + 1/(3×4) + … + 1/(10×11).",
  "options": [
   "13/22",
   "1/11",
   "1/2",
   "9/22",
   "2/5"
  ],
  "answer": 3,
  "solution": "1/[j(j+1)]=1/j−1/(j+1). All interior terms cancel, leaving 1/2−1/11=9/22.",
  "hint": "Use partial fractions on each summand.",
  "hint2": "Track the first and final terms.",
  "difficulty": "Technique practice",
  "tags": "Exact fractions · telescoping · cancellation"
 },
 {
  "id": "bank075-M3-mix-6",
  "module": "M3",
  "technique": "Mixtures · weighted ratios · replacement",
  "text": "A container initially contains 12 litres of pure juice. One third of its contents is removed and replaced with water, and then one quarter of the well-mixed contents is removed and replaced with water. How many litres of original juice remain?",
  "options": [
   "9",
   "5",
   "4",
   "7",
   "6"
  ],
  "answer": 4,
  "solution": "After the first removal 8 L remains. The second removal retains three quarters of that, giving 12×2/3×3/4=6 L.",
  "hint": "Track original juice, not total liquid.",
  "hint2": "Multiply retained fractions.",
  "difficulty": "Technique practice",
  "tags": "Mixtures · weighted ratios · replacement"
 },
 {
  "id": "bank075-M3-inverse-6",
  "module": "M3",
  "technique": "Inverse proportion · simultaneous constraints",
  "text": "The quantity y varies directly with x² and inversely with z. If x is multiplied by 8/7 and z by 6/7, what factor multiplies y?",
  "options": [
   "64/49",
   "32/21",
   "48/49",
   "21/32",
   "4/3"
  ],
  "answer": 1,
  "solution": "The ratio is ((8/7)²)/(6/7) = 32/21.",
  "hint": "Use a ratio rather than finding the constant.",
  "hint2": "Remember the square on x.",
  "difficulty": "Technique practice",
  "tags": "Inverse proportion · simultaneous constraints"
 },
 {
  "id": "bank075-M3-share-6",
  "module": "M3",
  "technique": "Ratio · transfer · conservation",
  "text": "A and B share money in the ratio 11:2. A gives B £9, after which they have equal amounts. How much money was shared initially?",
  "options": [
   "26",
   "22",
   "13",
   "52",
   "18"
  ],
  "answer": 0,
  "solution": "Write initial amounts 11t and 2t. Equality after transfer gives (11−2)t=2(11−2), so t=2. Total is 2(11+2)=26.",
  "hint": "A loses exactly what B gains.",
  "hint2": "Use the difference of their starting shares.",
  "difficulty": "Technique practice",
  "tags": "Ratio · transfer · conservation"
 },
 {
  "id": "bank075-M4-symmetric-6",
  "module": "M4",
  "technique": "Symmetric expressions · polynomial identities",
  "text": "Real numbers x and y satisfy x+y=9 and xy=8. Find x⁴+y⁴.",
  "options": [
   "4096",
   "4097",
   "4225",
   "4095",
   "6561"
  ],
  "answer": 1,
  "solution": "x²+y²=(x+y)²−2xy=65. Squaring and subtracting 2x²y² gives 4097.",
  "hint": "First compute x²+y².",
  "hint2": "Square that sum and remove the cross term.",
  "difficulty": "Technique practice",
  "tags": "Symmetric expressions · polynomial identities"
 },
 {
  "id": "bank075-M4-radical-6",
  "module": "M4",
  "technique": "Radical equations · extraneous roots",
  "text": "How many distinct real solutions does √(x+21) = x+9 have?",
  "options": [
   "1",
   "4",
   "0",
   "2",
   "3"
  ],
  "answer": 0,
  "solution": "Let t=x+9≥0. Squaring gives t²−t+(-12)=0. The constant is negative, so the roots have opposite signs; exactly one is admissible.",
  "hint": "The right side must be nonnegative.",
  "hint2": "Square, then check candidates.",
  "difficulty": "Technique practice",
  "tags": "Radical equations · extraneous roots"
 },
 {
  "id": "bank075-M4-absolute-6",
  "module": "M4",
  "technique": "Absolute value · piecewise linear inequalities",
  "text": "Find the length of the set of real x satisfying |x−9|+|x+9|≤29.",
  "options": [
   "18",
   "47",
   "29/2",
   "11",
   "29"
  ],
  "answer": 4,
  "solution": "Between −9 and 9, the sum is 18; outside, it is 2|x|. Thus |x|≤29/2, giving length 29.",
  "hint": "Split at the two absolute-value breakpoints.",
  "hint2": "Outside the central interval the sum is 2|x|.",
  "difficulty": "Technique practice",
  "tags": "Absolute value · piecewise linear inequalities"
 },
 {
  "id": "bank075-M5-projection-6",
  "module": "M5",
  "technique": "Vectors · perpendicular projection · distance",
  "text": "Find the squared distance from the point (9,0) to the line y=2x.",
  "options": [
   "108",
   "324",
   "81",
   "81/5",
   "324/5"
  ],
  "answer": 4,
  "solution": "The line is 2x−y=0. The squared distance is (2×9)²/(2²+1²)=324/5. Alternatively project onto a normal vector (2,−1).",
  "hint": "Use a normal to the line.",
  "hint2": "Squared distance avoids a square root.",
  "difficulty": "Technique practice",
  "tags": "Vectors · perpendicular projection · distance"
 },
 {
  "id": "bank075-M5-similar-6",
  "module": "M5",
  "technique": "Similar triangles · area ratio · geometry",
  "text": "In triangle ABC, D lies on AB with AD:DB=2:10. The line through D parallel to BC meets AC at E. Find the ratio of area ADE to area DBCE, expressed as a fraction.",
  "options": [
   "1/6",
   "1/36",
   "1/5",
   "1/35",
   "1/25"
  ],
  "answer": 3,
  "solution": "Linear ratio AD/AB=2/12; area fraction of ABC is 4/144. Divide this by the remaining fraction to get 1/35.",
  "hint": "Similarity gives a linear scale factor.",
  "hint2": "Compare the small triangle to the remainder, not the whole.",
  "difficulty": "Technique practice",
  "tags": "Similar triangles · area ratio · geometry"
 },
 {
  "id": "bank075-M5-dot-6",
  "module": "M5",
  "technique": "Vector geometry · dot product · perpendicularity",
  "text": "Vectors u=(9,2) and v=(3,t) are perpendicular. Find |u+v|².",
  "options": [
   "729/4",
   "1105/4",
   "94",
   "144",
   "1069/4"
  ],
  "answer": 1,
  "solution": "u·v=3×9+2t=0, so t=−27/2. Hence |u+v|²=(9+3)²+(2−27/2)²=1105/4.",
  "hint": "A zero dot product means perpendicular.",
  "hint2": "Use Pythagoras or compute the squared components.",
  "difficulty": "Technique practice",
  "tags": "Vector geometry · dot product · perpendicularity"
 },
 {
  "id": "bank075-M6-merge-6",
  "module": "M6",
  "technique": "Combined mean · weighted average · statistics",
  "text": "A group of 11 students has mean score 22. A second group of 13 students has mean score 33. Removing one student from the combined group leaves mean 23. What was the removed score?",
  "options": [
   "142",
   "143",
   "140",
   "144",
   "141"
  ],
  "answer": 0,
  "solution": "Combined total is 671. The remaining 23 students have total 529. Their difference is 142.",
  "hint": "Convert each mean into a total.",
  "hint2": "Subtract the new total from the old total.",
  "difficulty": "Technique practice",
  "tags": "Combined mean · weighted average · statistics"
 },
 {
  "id": "bank075-M6-variance-6",
  "module": "M6",
  "technique": "Variance · affine transformation · statistics",
  "text": "A dataset has mean 10 and variance 12. Every value x is transformed to y=−3x+14. Find E(y²) for the transformed data.",
  "options": [
   "108",
   "292",
   "256",
   "912",
   "364"
  ],
  "answer": 4,
  "solution": "New mean is −3(10)+14=-16; new variance is 9(12). Since E(y²)=Var(y)+E(y)², the result is 364.",
  "hint": "Variance scales with the square of the multiplier.",
  "hint2": "Use the second-moment identity.",
  "difficulty": "Technique practice",
  "tags": "Variance · affine transformation · statistics"
 },
 {
  "id": "bank075-M6-missing-6",
  "module": "M6",
  "technique": "Mean · variance · missing data",
  "text": "Five values are 1, 3, 11, x, y. Their mean is 11, and x−y=2. Find xy.",
  "options": [
   "400",
   "398",
   "401",
   "399",
   "397"
  ],
  "answer": 3,
  "solution": "x+y=5(11)−(1+3+11)=40. Then 4xy=(x+y)²−(x−y)², giving 399.",
  "hint": "Use the total implied by the mean.",
  "hint2": "Use a difference of squares.",
  "difficulty": "Technique practice",
  "tags": "Mean · variance · missing data"
 },
 {
  "id": "bank075-M7-cond-6",
  "module": "M7",
  "technique": "Conditional probability · combinations · hypergeometric",
  "text": "A bag contains 10 red and 9 blue counters. Three are selected without replacement. Given that at least one is red, find the probability exactly two are red.",
  "options": [
   "27/59",
   "10/19",
   "8/59",
   "135/323",
   "6/59"
  ],
  "answer": 0,
  "solution": "Favourable selections: C(10,2)×9=405. Conditional sample space: C(19,3)−C(9,3)=885. Divide to get 27/59.",
  "hint": "Use unordered selections.",
  "hint2": "Remove the all-blue selections from the denominator.",
  "difficulty": "Advanced practice",
  "tags": "Conditional probability · combinations · hypergeometric"
 },
 {
  "id": "bank075-M7-parity-6",
  "module": "M7",
  "technique": "Conditional probability · combinatorics · parity · complementary counting",
  "text": "Three distinct integers are chosen from 1 to 20. Given that their sum is even, find the probability that all three are even.",
  "options": [
   "1/2",
   "2/19",
   "1/4",
   "1/8",
   "4/19"
  ],
  "answer": 4,
  "solution": "Even sum requires zero or two odd integers. Count C(10,3) all-even triples and 10×C(10,2) with two odds. The ratio is 4/19.",
  "hint": "Classify the parity patterns.",
  "hint2": "Condition on even sum before taking the ratio.",
  "difficulty": "Advanced practice",
  "tags": "Conditional probability · combinatorics · parity · complementary counting"
 },
 {
  "id": "bank075-M7-arrange-6",
  "module": "M7",
  "technique": "Conditional probability · permutations · restrictions · complementary counting",
  "text": "11 distinct books are arranged on a shelf. Given that books A and B are not adjacent, what is the probability that book C is immediately next to A?",
  "options": [
   "1/10",
   "2/11",
   "1/5",
   "2/9",
   "1/11"
  ],
  "answer": 2,
  "solution": "Allowed arrangements: (11−2)(10)!. The C,A adjacent arrangements number 2(10)!, of which 2(9)! have A between B and C. Their difference is 2(11−2)(9)!. Divide by the allowed count to obtain 2/10.",
  "hint": "Treat adjacent books as a block.",
  "hint2": "Subtract the arrangements with A between B and C.",
  "difficulty": "Advanced practice",
  "tags": "Conditional probability · permutations · restrictions · complementary counting"
 },
 {
  "id": "bank075-MM1-reciprocal-6",
  "module": "MM1",
  "technique": "Quartic · reciprocal polynomial · root counting",
  "text": "How many distinct real roots does x⁴−(8)x³+(-31)x²−(8)x+1=0 have?",
  "options": [
   "0",
   "1",
   "2",
   "3",
   "4"
  ],
  "answer": 4,
  "solution": "Let t=x+1/x. The transformed quadratic has roots -3 and 11. Each t outside [−2,2] gives two distinct x; each endpoint gives one, and interior values give none. Total 4.",
  "hint": "Use the reciprocal symmetry.",
  "hint2": "Treat t=2 separately.",
  "difficulty": "Advanced practice",
  "tags": "Quartic · reciprocal polynomial · root counting"
 },
 {
  "id": "bank075-MM1-range-6",
  "module": "MM1",
  "technique": "Rational function · discriminant · maximum",
  "text": "Find the maximum of f(x)=(x²+18x+1)/(x²+1) for real x.",
  "options": [
   "19",
   "9",
   "-8",
   "18",
   "10"
  ],
  "answer": 4,
  "solution": "f(x)=1+18x/(x²+1). Since (x−1)²≥0, 2x/(x²+1)≤1, with equality at x=1. Maximum = 10.",
  "hint": "Separate the constant term.",
  "hint2": "Use (x−1)²≥0.",
  "difficulty": "Advanced practice",
  "tags": "Rational function · discriminant · maximum"
 },
 {
  "id": "bank075-MM1-compose-6",
  "module": "MM1",
  "technique": "Composite functions · inverse · quadratic roots",
  "text": "Let f(x)=x²−9. How many distinct real x satisfy f(f(x))=0?",
  "options": [
   "3",
   "2",
   "4",
   "1",
   "0"
  ],
  "answer": 2,
  "solution": "f(x)=±√9. Hence x²=9±√9. Both values are strictly positive and distinct, giving four roots.",
  "hint": "Solve the outer function first.",
  "hint2": "Check both resulting values for x².",
  "difficulty": "Advanced practice",
  "tags": "Composite functions · inverse · quadratic roots"
 },
 {
  "id": "bank075-MM2-gp-6",
  "module": "MM2",
  "technique": "Geometric progression · simultaneous sums",
  "text": "A geometric progression has positive terms. Its first two terms sum to 50 and its next two terms sum to 800. Find the fifth term.",
  "options": [
   "10240",
   "2560",
   "640",
   "3200",
   "160"
  ],
  "answer": 1,
  "solution": "Ratio of the two sums is r²=16, and positivity gives r=4. First term is 10; fifth is 10×4⁴=2560.",
  "hint": "Compare the two sums without expanding them.",
  "hint2": "Positivity fixes the sign of the common ratio.",
  "difficulty": "Advanced practice",
  "tags": "Geometric progression · simultaneous sums"
 },
 {
  "id": "bank075-MM2-ap-6",
  "module": "MM2",
  "technique": "Arithmetic progression · sums · symmetry",
  "text": "An arithmetic progression has sum of its first 10 terms equal to 110 and sum of its first 20 terms equal to 420. Find its 30th term.",
  "options": [
   "30",
   "60",
   "58",
   "62",
   "40"
  ],
  "answer": 1,
  "solution": "The average of first 10 terms is 11; for first 20 it is 21. Their difference equals (10/2)d, so d=2. From a+(10−1)= 11, a=2. Term 30= 60.",
  "hint": "Write each average in terms of a and d.",
  "hint2": "Subtract to eliminate a.",
  "difficulty": "Advanced practice",
  "tags": "Arithmetic progression · sums · symmetry"
 },
 {
  "id": "bank075-MM2-infinite-6",
  "module": "MM2",
  "technique": "Infinite geometric series · even and odd indexed terms",
  "text": "A positive convergent geometric series has total 121 and its even-indexed terms sum to 11. Find its first term.",
  "options": [
   "99/10",
   "121",
   "110",
   "121/10",
   "1089/10"
  ],
  "answer": 4,
  "solution": "Even-indexed sum / total = r/(1+r) = 1/11; hence r=1/10. First term is total ×(1−r)=1089/10.",
  "hint": "Split the series into odd and even index terms.",
  "hint2": "The even sum is r times the odd sum.",
  "difficulty": "Advanced practice",
  "tags": "Infinite geometric series · even and odd indexed terms"
 },
 {
  "id": "bank075-MM3-chord-6",
  "module": "MM3",
  "technique": "Circle · chord · perpendicular bisector",
  "text": "The circle x²+y²=104 meets the vertical line x=10 at two points. A second chord parallel to this one has twice its length. Find the squared distance of the second chord from the origin.",
  "options": [
   "100",
   "84",
   "96",
   "88",
   "104"
  ],
  "answer": 3,
  "solution": "First half-length is 2; second half-length is 4. Distance squared = 104−16=88.",
  "hint": "Use the right triangle from the centre to the midpoint.",
  "hint2": "Doubling chord length doubles its half-length.",
  "difficulty": "Advanced practice",
  "tags": "Circle · chord · perpendicular bisector"
 },
 {
  "id": "bank075-MM3-tangent-6",
  "module": "MM3",
  "technique": "Circle · tangent · distance to line",
  "text": "The line 3x+4y=c is tangent to the circle (x−9)²+(y−2)²=81. Find the product of the two possible values of c.",
  "options": [
   "-800",
   "1225",
   "3250",
   "2025",
   "35"
  ],
  "answer": 0,
  "solution": "Distance from centre (9,2) to line equals radius 9. Thus |3(9)+8−c|=5(9), giving c=35±45. Product is -800.",
  "hint": "Distance from centre to tangent equals radius.",
  "hint2": "Use a difference of squares.",
  "difficulty": "Advanced practice",
  "tags": "Circle · tangent · distance to line"
 },
 {
  "id": "bank075-MM3-intersect-6",
  "module": "MM3",
  "technique": "Parabola · line · intersection separation",
  "text": "The line y=20x−c intersects y=x² at two points whose x-coordinates differ by 6. Find c.",
  "options": [
   "97",
   "100",
   "94",
   "109",
   "91"
  ],
  "answer": 4,
  "solution": "Intersection equation x²−20x+c=0 has roots 10±3. Their product is 91.",
  "hint": "The midpoint of the roots is fixed by their sum.",
  "hint2": "Use the product of the roots.",
  "difficulty": "Advanced practice",
  "tags": "Parabola · line · intersection separation"
 },
 {
  "id": "bank075-MM4-count-6",
  "module": "MM4",
  "technique": "Trigonometric equations · periodicity · root counting",
  "text": "How many distinct solutions of sin(9x)=1/2 lie in 0≤x<2π?",
  "options": [
   "17",
   "9",
   "36",
   "19",
   "18"
  ],
  "answer": 4,
  "solution": "As x runs over [0,2π), 9x runs over 9 complete periods. Each contains two solutions, so the total is 18.",
  "hint": "Change variables to the entire angle.",
  "hint2": "Count solutions in a single period.",
  "difficulty": "Advanced practice",
  "tags": "Trigonometric equations · periodicity · root counting"
 },
 {
  "id": "bank075-MM4-identity-6",
  "module": "MM4",
  "technique": "Trigonometric identities · exact values · double angle",
  "text": "If sin θ+cos θ=10/9 and θ is real, find sin 2θ.",
  "options": [
   "10/9",
   "100/81",
   "81/100",
   "19/81",
   "2/9"
  ],
  "answer": 3,
  "solution": "Square the given equation: sin²θ+cos²θ+2sinθcosθ=1+sin2θ. Subtract 1 to get 19/81.",
  "hint": "Square the sum.",
  "hint2": "Recognise the double-angle identity.",
  "difficulty": "Advanced practice",
  "tags": "Trigonometric identities · exact values · double angle"
 },
 {
  "id": "bank075-MM4-range-6",
  "module": "MM4",
  "technique": "Trigonometric optimisation · amplitude · double angle",
  "text": "Find the maximum of 9sin²x+13cos²x+6sin x cos x for real x.",
  "options": [
   "9+√13",
   "13+√13",
   "11+√13",
   "11+√5",
   "11+5"
  ],
  "answer": 2,
  "solution": "Use double-angle identities to obtain 11+2cos2x+3sin2x. The sinusoidal amplitude is √(2²+3²)=√13, attained for a suitable angle.",
  "hint": "Rewrite using cos2x and sin2x.",
  "hint2": "The maximum of A cos t+B sin t is √(A²+B²).",
  "difficulty": "Advanced practice",
  "tags": "Trigonometric optimisation · amplitude · double angle"
 },
 {
  "id": "bank075-MM5-exp-6",
  "module": "MM5",
  "technique": "Exponential equations · substitution · product of roots",
  "text": "Let x and y be the two real solutions of 4^t−(1536)2^t+524288=0. Find x+y.",
  "options": [
   "9",
   "10",
   "20",
   "19",
   "18"
  ],
  "answer": 3,
  "solution": "Put u=2^t>0. The quadratic roots are 512 and 1024. Thus t=9 or 10; their sum is 19.",
  "hint": "Substitute u=2^t.",
  "hint2": "Use the product or factor the quadratic.",
  "difficulty": "Advanced practice",
  "tags": "Exponential equations · substitution · product of roots"
 },
 {
  "id": "bank075-MM5-logs-6",
  "module": "MM5",
  "technique": "Logarithms · domain restrictions · quadratic",
  "text": "Solve log₂(x−1)+log₂(x+1)=log₂(80).",
  "options": [
   "-9",
   "9",
   "81",
   "10",
   "8"
  ],
  "answer": 1,
  "solution": "Domain x>1. Combine logarithms to obtain x²−1=80. Candidates ±9; only the positive candidate is in the domain.",
  "hint": "Find the common logarithm domain first.",
  "hint2": "Combine the logarithms before solving.",
  "difficulty": "Advanced practice",
  "tags": "Logarithms · domain restrictions · quadratic"
 },
 {
  "id": "bank075-MM5-bases-6",
  "module": "MM5",
  "technique": "Change of base · logarithmic identities",
  "text": "If log₂ a=9 and logₐ b=10, find log_b(8a).",
  "options": [
   "2/15",
   "6/5",
   "9/10",
   "1/30",
   "15/2"
  ],
  "answer": 0,
  "solution": "log₂ b=9(10); log₂(8a)=3+9. Change base gives 2/15.",
  "hint": "Convert both logarithms to base 2.",
  "hint2": "Use log of a product.",
  "difficulty": "Advanced practice",
  "tags": "Change of base · logarithmic identities"
 },
 {
  "id": "bank075-MM6-stationary-6",
  "module": "MM6",
  "technique": "Differentiation · cubic · stationary values",
  "text": "For f(x)=x³−243x, find the difference between the local maximum and local minimum values.",
  "options": [
   "18",
   "324",
   "729",
   "1458",
   "2916"
  ],
  "answer": 4,
  "solution": "f′(x)=3(x²−81), zero at ±9. The local maximum at −9 is 1458; the local minimum at 9 is −1458. Difference = 2916.",
  "hint": "Find both stationary points.",
  "hint2": "The question asks for y-values, not x-values.",
  "difficulty": "Advanced practice",
  "tags": "Differentiation · cubic · stationary values"
 },
 {
  "id": "bank075-MM6-tangent-6",
  "module": "MM6",
  "technique": "Differentiation · tangents · parameter equations",
  "text": "How many distinct tangents to y=x³−27x² pass through (0,0)?",
  "options": [
   "1",
   "3",
   "4",
   "2",
   "0"
  ],
  "answer": 3,
  "solution": "The tangent intercept at a is g(a)=−2a³+27a². Its derivative is −6a(a−9), so g has local minimum 0 at a=0 and local maximum 729 at a=9. Comparing 0 with these extrema gives 2 distinct contact points. A cubic cannot have one tangent touching at two distinct points, since that would require two double roots.",
  "hint": "Express the tangent intercept using f(a)−af′(a).",
  "hint2": "Count distinct roots, not multiplicities.",
  "difficulty": "Advanced practice",
  "tags": "Differentiation · tangents · parameter equations"
 },
 {
  "id": "bank075-MM6-optim-6",
  "module": "MM6",
  "technique": "Optimisation · derivative · constrained area",
  "text": "A rectangle has two vertices on the x-axis and two on y=100−x² above the axis. Its sides are parallel to the axes. If the area is maximal, what is the square of its width?",
  "options": [
   "400",
   "100",
   "400/3",
   "100/3",
   "200/3"
  ],
  "answer": 2,
  "solution": "Let half-width be t>0. Area A=2t(100−t²). Derivative 2100−6t²=0, so t²=100/3. Width squared = 4t²=400/3. The endpoint areas vanish and the stationary value is a maximum.",
  "hint": "Symmetry gives the two top corners at ±t.",
  "hint2": "Differentiate the area, not the perimeter.",
  "difficulty": "Advanced practice",
  "tags": "Optimisation · derivative · constrained area"
 },
 {
  "id": "bank075-MM7-area-6",
  "module": "MM7",
  "technique": "Definite integration · area between curves",
  "text": "Find the area enclosed by y=x² and y=9x.",
  "options": [
   "243/4",
   "243/2",
   "729/2",
   "243",
   "27/2"
  ],
  "answer": 1,
  "solution": "Intersections are x=0 and x=9; line lies above parabola between them. Integrate 9x−x² from 0 to 9, obtaining 9³/2−9³/3=243/2.",
  "hint": "Find intersection limits first.",
  "hint2": "Subtract lower function from upper.",
  "difficulty": "Advanced practice",
  "tags": "Definite integration · area between curves"
 },
 {
  "id": "bank075-MM7-symmetry-6",
  "module": "MM7",
  "technique": "Integration · odd and even functions · symmetry",
  "text": "Evaluate ∫ from −9 to 9 of (3x⁴−2x³+1) dx.",
  "options": [
   "387189/5",
   "177192/5",
   "354294/5",
   "354384/5",
   "354339/5"
  ],
  "answer": 3,
  "solution": "The odd term integrates to zero over symmetric limits. The even terms give 2[3x⁵/5+x] from 0 to 9, equal to 354384/5.",
  "hint": "Separate the odd and even terms.",
  "hint2": "Double the even integral on the positive half.",
  "difficulty": "Advanced practice",
  "tags": "Integration · odd and even functions · symmetry"
 },
 {
  "id": "bank075-MM7-signed-6",
  "module": "MM7",
  "technique": "Absolute area · signed integral · zero crossings",
  "text": "Find the total area between y=x²−81 and the x-axis from x=0 to x=18.",
  "options": [
   "1458",
   "729",
   "1944",
   "486",
   "972"
  ],
  "answer": 0,
  "solution": "Split at x=9. The first area is ∫(81−x²) = 29³/3. The second is ∫(x²−81) from 9 to 18 = 49³/3. Total is 1458.",
  "hint": "The curve changes sign at x=9.",
  "hint2": "Integrate the absolute value in two pieces.",
  "difficulty": "Advanced practice",
  "tags": "Absolute area · signed integral · zero crossings"
 },
 {
  "id": "bank075-MM8-absgraph-6",
  "module": "MM8",
  "technique": "Absolute value graph · intersections · root counting",
  "text": "How many distinct real solutions does |x²−81|=83 have?",
  "options": [
   "3",
   "2",
   "4",
   "1",
   "0"
  ],
  "answer": 1,
  "solution": "Solve x²=81+83 or x²=81−83. Negative values give no real roots, zero gives one, positive gives two; if the two values coincide count only once. Total 2.",
  "hint": "Split into positive and negative cases.",
  "hint2": "Zero gives only one distinct square root.",
  "difficulty": "Advanced practice",
  "tags": "Absolute value graph · intersections · root counting"
 },
 {
  "id": "bank075-MM8-shift-6",
  "module": "MM8",
  "technique": "Graph transformations · horizontal scale · area",
  "text": "The graph y=f(x) encloses area 9 with the x-axis on [1,4], and f(x)≥0 on that interval. Find the area enclosed by y=3f(2x−1) on the corresponding transformed interval.",
  "options": [
   "27",
   "6",
   "27/2",
   "9/2",
   "54"
  ],
  "answer": 2,
  "solution": "Horizontal scale is 1/2 and vertical scale is 3. Area scales by 3/2, so area = 27/2.",
  "hint": "Determine the horizontal scale from the argument.",
  "hint2": "Multiply the horizontal and vertical factors.",
  "difficulty": "Advanced practice",
  "tags": "Graph transformations · horizontal scale · area"
 },
 {
  "id": "bank075-MM8-piecewise-6",
  "module": "MM8",
  "technique": "Piecewise graphs · modulus · intersection count",
  "text": "How many distinct real solutions of |x−9|=|2x+9| are there?",
  "options": [
   "1",
   "3",
   "0",
   "2",
   "4"
  ],
  "answer": 3,
  "solution": "Square both sides (equivalent for nonnegative quantities). Factor the difference of squares: (−x−18)(3x)=0. Thus x=0 or x=−18, distinct.",
  "hint": "Both sides are nonnegative, so squaring is reversible.",
  "hint2": "Factor as a difference of squares.",
  "difficulty": "Advanced practice",
  "tags": "Piecewise graphs · modulus · intersection count"
 },
 {
  "id": "bank075-Arg-threshold-6",
  "module": "Arg",
  "technique": "Necessary and sufficient conditions · implication · inequality",
  "text": "For real x, let P be x²>100 and Q be |x|>10. Which description of P as a condition for Q is correct?",
  "options": [
   "Neither necessary nor sufficient",
   "Sufficient but not necessary",
   "Necessary and sufficient",
   "Necessary but not sufficient",
   "The two conditions are both impossible"
  ],
  "answer": 2,
  "solution": "P is equivalent to |x|>10. Compare the nested intervals with Q: |x|>10. The thresholds are equal, giving equivalence.",
  "hint": "Translate x² into an absolute-value condition.",
  "hint2": "Test both directions separately.",
  "difficulty": "Technique practice",
  "tags": "Necessary and sufficient conditions · implication · inequality"
 },
 {
  "id": "bank075-Arg-negation-6",
  "module": "Arg",
  "technique": "Quantifiers · negation · logic",
  "text": "Which statement is the logical negation of “For every real x>9, there exists a real y such that y²<x” ?",
  "options": [
   "There exists x>9 such that every real y satisfies y²>x.",
   "There exists x≤9 such that every real y satisfies y²≥x.",
   "For every x>9, every real y satisfies y²≥x.",
   "There exists x>9 and a real y with y²≥x.",
   "There exists x>9 such that every real y satisfies y²≥x."
  ],
  "answer": 4,
  "solution": "Negation swaps universal and existential quantifiers, preserves their domains, and replaces the strict inequality by its complement.",
  "hint": "Negate the outer quantifier first.",
  "hint2": "Then negate the inner existential and the inequality.",
  "difficulty": "Technique practice",
  "tags": "Quantifiers · negation · logic"
 },
 {
  "id": "bank075-Arg-contra-6",
  "module": "Arg",
  "technique": "Contrapositive · converse · implication",
  "text": "Which implication is the contrapositive of “If an integer n is divisible by 14, then n is divisible by 7” ?",
  "options": [
   "If n is divisible by 7, then n is divisible by 14.",
   "If n is divisible by 14, then n is not divisible by 7.",
   "If n is not divisible by 7, then n is divisible by 14.",
   "If n is not divisible by 7, then n is not divisible by 14.",
   "If n is not divisible by 14, then n is not divisible by 7."
  ],
  "answer": 3,
  "solution": "The contrapositive of P⇒Q is ¬Q⇒¬P. It is logically equivalent to the original implication.",
  "hint": "Reverse the order and negate both propositions.",
  "hint2": "Do not confuse the contrapositive with the converse.",
  "difficulty": "Technique practice",
  "tags": "Contrapositive · converse · implication"
 },
 {
  "id": "bank075-Prf-bound-6",
  "module": "Prf",
  "technique": "Proof · completing the square · sharp inequality",
  "text": "Find the largest real constant c such that x²−18x+91≥c for all real x.",
  "options": [
   "10",
   "91",
   "19",
   "11",
   "9"
  ],
  "answer": 0,
  "solution": "Complete the square: (x−9)²+10. The square is nonnegative and vanishes at x=9, so 10 is both a valid and sharp bound.",
  "hint": "Complete the square.",
  "hint2": "A sharp bound must be attained.",
  "difficulty": "Technique practice",
  "tags": "Proof · completing the square · sharp inequality"
 },
 {
  "id": "bank075-Prf-divisible-6",
  "module": "Prf",
  "technique": "Proof by divisibility · consecutive integers · modular arithmetic",
  "text": "What is the greatest positive integer that divides (m+9)³−(m+9) for every integer m?",
  "options": [
   "2",
   "3",
   "6",
   "12",
   "24"
  ],
  "answer": 2,
  "solution": "Put t=m+9. Then t³−t=(t−1)t(t+1), a product of three consecutive integers. One is divisible by 3 and at least one by 2, so 6 divides it. Taking t=2 gives exactly 6, proving maximality.",
  "hint": "Factor the expression into consecutive factors.",
  "hint2": "Find one value that rules out larger common divisors.",
  "difficulty": "Technique practice",
  "tags": "Proof by divisibility · consecutive integers · modular arithmetic"
 },
 {
  "id": "bank075-Prf-amgm-6",
  "module": "Prf",
  "technique": "Proof · AM-GM · equality condition",
  "text": "For positive x, which argument correctly proves x+81/x≥18?",
  "options": [
   "Use (x+9)²≥0 and divide by x>0.",
   "Use (x−9)²≥0 and divide by x>0.",
   "Check x=9 and conclude the inequality holds for all x.",
   "Use x²−81≥0 for every x>0.",
   "Since x>0, assume x≥9."
  ],
  "answer": 1,
  "solution": "(x−9)²≥0 expands to x²−18x+81≥0. Divide by positive x and rearrange. Equality holds at x=9.",
  "hint": "Try a perfect square.",
  "hint2": "Division by a positive quantity preserves the inequality.",
  "difficulty": "Technique practice",
  "tags": "Proof · AM-GM · equality condition"
 },
 {
  "id": "bank075-Err-cancel-6",
  "module": "Err",
  "technique": "Invalid proof · division by zero · domain restrictions",
  "text": "A student solves (x−9)(x+10)=0 by dividing by x−9, and concludes x=−10 is the only root. What is the error?",
  "options": [
   "Dividing by any expression always reverses the equality.",
   "Both factors must be zero simultaneously.",
   "The zero-product rule applies only to positive factors.",
   "The remaining linear equation has no solutions.",
   "Division assumes x≠9, discarding a valid root."
  ],
  "answer": 4,
  "solution": "At x=9 the original product is zero but the divisor vanishes. The zero-product rule gives both x=9 and x=−10.",
  "hint": "Check when the divisor is zero.",
  "hint2": "Substitute the discarded value into the original equation.",
  "difficulty": "Technique practice",
  "tags": "Invalid proof · division by zero · domain restrictions"
 },
 {
  "id": "bank075-Err-sqrt-6",
  "module": "Err",
  "technique": "Invalid reasoning · square roots · counterexample",
  "text": "A proof claims √((x−9)²)=x−9 for all real x. Which statement identifies the precise problem?",
  "options": [
   "The equality fails for x<9; the square root equals |x−9|.",
   "Squaring a real number always preserves its sign.",
   "The equality fails only at x=9.",
   "The square root is undefined for all negative x.",
   "The equality is valid only for x<9."
  ],
  "answer": 0,
  "solution": "The principal square root is nonnegative. If x<9, x−9<0 while √((x−9)²)=9−x>0. The claim is valid only for x≥9.",
  "hint": "A principal square root cannot be negative.",
  "hint2": "Find when x−9 is negative.",
  "difficulty": "Technique practice",
  "tags": "Invalid reasoning · square roots · counterexample"
 },
 {
  "id": "bank075-Err-converse-6",
  "module": "Err",
  "technique": "Invalid reasoning · converse · counterexamples",
  "text": "A student argues: if an integer is divisible by 14, it is even. Since 16 is even, it is divisible by 14. Which explanation is correct?",
  "options": [
   "The original implication is false.",
   "The contrapositive of every true statement is false.",
   "Every even integer is divisible by every even integer.",
   "The conclusion follows by definition of an even integer.",
   "The converse of a true implication need not be true."
  ],
  "answer": 4,
  "solution": "The original implication is true, but 16 is not divisible by 14 because 14≥4 and the remainder is 2. This is a counterexample to the converse.",
  "hint": "Identify which implication was used backwards.",
  "hint2": "Test the proposed number by division.",
  "difficulty": "Technique practice",
  "tags": "Invalid reasoning · converse · counterexamples"
 }
];
window.FRESH_BANK075.forEach(q=>{q.topic=window.FRESH_TMUA_COURSE.find(m=>m.id===q.module).title;});
