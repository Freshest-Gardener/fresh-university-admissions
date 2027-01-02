const PIP={
 "2015-1-1": [
  "What would you mark on a blank set of axes first? The exponential is always positive. That leaves just the quadratic to decide where we cross the axis.",
  "Factor it as (2x−1)(x−2). We cross at x=½ and x=2, and at x=0 the height is 2. The right end shoots upwards. The left end tends to zero from above because the exponential beats every power.",
  "Here is the useful shortcut. Differentiating eˣ times a polynomial leaves eˣ times the sum of the polynomial and its derivative. Add 4x−5 to 2x²−5x+2.",
  "We get eˣ(2x²−x−3)=eˣ(2x−3)(x+1). So the slope is positive before −1, negative up to 3/2, then positive. Substituting gives a peak H=9/e and a trough L=−e^(3/2).",
  "Imagine moving a ruler upwards across your sketch. Below the trough there are no intersections. Exactly at the trough there is one, because touching counts only once.",
  "Between the trough and zero there are two intersections. At zero there are still two. Look closely at the left tail. It approaches zero but never actually gets there on that branch.",
  "Move just above zero. A third intersection appears on the left. We have three until we reach the peak. At the peak two merge, leaving two distinct intersections. Above the peak only the right branch survives.",
  "For the last sketch, call the old input t. Now t=x², so we only need the old graph for t≥0. This is why the peak at negative one disappears.",
  "Every positive input t gives two positions, x=±√t. The new graph is even. Mark the four zeros at ±1/√2 and ±√2. Both minima have height L at ±√(3/2).",
  "At the origin we have height 2. A tiny move either way gives a positive t on the falling branch. So the origin is a local maximum. The chain rule confirms it, since the new derivative is 2x f′(x²)."
 ],
 "2015-1-2": [
  "Start with 15° = 45° − 30°. Expand the difference of angles to get cos 15° = (√6+√2)/4 and sin 15° = (√6−√2)/4.",
  "Why these two angles? We know every sine and cosine for 45 and 30 degrees. For cosine of a difference add the two products. For sine, subtract. That switch is where the two surds get different signs.",
  "The triple angle formula says 4 cos³ t − 3 cos t = cos 3t. Adding 120° to t makes one full turn in 3t. That gives three candidate roots.",
  "Expand cos(α ± 120°) to get −cos α/2 ∓ √3 sin α/2. Repeated values are counted with multiplicity.",
  "To check no root has been lost, divide by x−cos α. The remaining quadratic is 4x²+4x cos α+4cos²α−3. Its discriminant is 48sin²α, which also handles a repeated root.",
  "Set y = 2 cos t. The cubic becomes 2 cos 3t = √2. Use t = 15°, 135°, 255°. The answers are (√6+√2)/2, −√2 and (√2−√6)/2. Their sum is zero."
 ],
 "2015-1-3": [
  "Draw the guard’s two limiting sight lines through the nearest corners of the building. Compare hidden lengths, because the total perimeter is the same.",
  "Call the gap on either side d=(b−a)/2. From a corner the limiting ray has slope d/(d+a). At distance b its height is bd/(d+a). The remainder of that wall is hidden. Double it by symmetry.",
  "From a corner each far wall loses b − b(b−a)/(b+a). The total hidden length is 4ab/(b+a).",
  "For the midpoint guard the near face is a distance d away and has half-width a/2. Similar triangles scale that half-width by b/d at the far wall. Compare the total width ab/d with b to see why the split occurs at 3a.",
  "From a midpoint the projected shadow on the far wall has width 2ab/(b−a). For b ≥ 3a this fits, and comparison favours the midpoint when the inequality is strict.",
  "When the shadow fits, subtract its width from the corner shadow. The difference is 2ab(b−3a)/[(b+a)(b−a)]. It is positive above the threshold, so the midpoint loses less wall.",
  "For b < 3a the shadow reaches the side walls first. The hidden length is b + 2[b − b(b−a)/(2a)]. Subtract 4ab/(b+a) to get b²(3a−b)/[a(b+a)]. Choose a corner. At equality the positions tie."
 ],
 "2015-1-4": [
  "The tangent gradient at the midpoint is x/2. Name the angle of the rod θ. Then x = 2 tan θ and y = tan² θ.",
  "Travel backwards a distance b along the unit direction (cos θ, sin θ). This gives the endpoint (2 tan θ − b cos θ, tan² θ − b sin θ).",
  "At contact put t = tan α. The tangent through (2t,t²) has equation y = tx − t². Its intercept is −t².",
  "Why is the tangent below the curve? Subtract tx−t² from x²/4. The result is a square, so the gap is never negative. This tells us the correct order for the area integral.",
  "Subtract the tangent from the parabola. The gap is (x−2t)²/4. Integrate from 0 to 2t to get 2t³/3.",
  "An antiderivative of the gap is (x−2t)³/12. At the right endpoint this vanishes. Subtract the left value −8t³/12. That leaves 2tan³α/3."
 ],
 "2015-1-5": [
  "In the first integral put u = t−1. The limits become zero and two. For x positive the answer is 2ˣ/x.",
  "When x is fixed, the antiderivative is uˣ/x. The lower endpoint contributes zero precisely because x is positive. Differentiating the answer gives 2ˣ(x ln 2−1)/x².",
  "Its derivative has the sign of x ln 2 − 1. Mark the minimum at (1/ln 2, e ln 2). Both ends rise without bound.",
  "In the second integral integrate with respect to t, holding x fixed. For x ≠ 0 the result is (abs(1+x) − abs(1−x))/x.",
  "Check the antiderivative −√(1−2xt+x²)/x by differentiating in t. The minus signs cancel. At the two limits we meet the square roots of (1−x)² and (1+x)².",
  "The square roots require absolute values. Between −1 and 1 the height is 2, including zero by direct integration. Outside use 2 divided by the absolute value of x. The graph is even.",
  "At x=1 and −1 an endpoint is singular. The inverse square root still integrates to a finite value. Draw solid joins at both points, then let the two outer branches approach zero."
 ],
 "2015-1-6": [
  "Call a quarter turn clockwise R. If A has vector a and A′ has vector c, the other two vertices have vectors Ra and Rc.",
  "The first two midpoint vectors are (a+Ra)/2 and (Ra+c)/2. Subtracting eliminates the shared vertex. This cancellation works all the way round the quadrilateral.",
  "Subtract neighbouring midpoint vectors. The first two sides are (c−a)/2 and R(c−a)/2. They are perpendicular and have the same length.",
  "The remaining sides are their negatives. This proves a square. Its area is the squared distance AA′ divided by four.",
  "Expand the area as (|a|²+|c|²−2a·c)/4. Only the dot product changes. Its least possible value is −|a||c|, exactly when the vectors point in opposite directions.",
  "The lengths OA and OA′ are fixed. The distance AA′ is greatest on opposite rays. Since OB is perpendicular to OA, angle BOA′ is 90°."
 ],
 "2015-1-7": [
  "The interval is closed, so test both endpoints as well as stationary points. Differentiate to obtain 6x(a−3x).",
  "The values at −1/3, 0 and 1 are a/3+2/9, 0 and 3a−6. The interior peak at a/3 gives a³/9 only when a≤3.",
  "The derivative tells us which comparisons matter. To the left of zero the function falls. To the right it rises until a/3 and then falls, provided that turning point lies inside the interval.",
  "Compare the peak to the left endpoint. Nine times their difference is a³−3a−2 = (a−2)(a+1)². This changes sign at 2.",
  "When a≥3 the right endpoint is the best point on the positive side. Subtract the left endpoint value to get (24a−56)/9. Already positive at 3, this increases thereafter.",
  "Up to a=2 use a/3+2/9. Between 2 and 3 use a³/9. After 3 the peak has left the interval and the maximum is 3a−6. Both joins agree."
 ],
 "2015-1-8": [
  "Pair the first and last integers. Each pair sums to n+1, giving n(n+1)/2 even when a middle term is left over.",
  "For a proof without a separate middle case, write the sum once forwards and once backwards. There are n columns each totalling n+1. Divide by two because we counted the sum twice.",
  "Modulo N, the powers of N−m and m cancel because the exponent is odd. Pair the terms of S around n/2. The last term nᵏ is already divisible by n.",
  "If you prefer the binomial theorem, every term of (N−m)ᵏ except (−m)ᵏ contains N. Since k is odd, that last term is precisely cancelled by mᵏ.",
  "For odd n this gives divisibility by n. For even n the unpaired middle contributes (n/2)ᵏ so divisibility by n/2 survives.",
  "Pair again with N=n+1. This supplies n+1 for even n and (n+1)/2 for odd n. The two divisors are coprime, so their product divides S.",
  "Why can the divisors be multiplied? For even n they are n/2 and n+1. For odd n they are n and (n+1)/2. A common divisor would divide both consecutive numbers, so it must be one."
 ],
 "2015-1-9": [
  "The time of arrival includes the release time. For this idealised projectile model write T(t)=t+2u sin α/g.",
  "Since α decreases at rate λ, T′=1−cos α/k. The cosine increases over this interval, so a stationary point is a maximum.",
  "When k lies between ½ and √3/2, use cos α=k in the range u² sin(2α)/g to get 2ku²√(1−k²)/g.",
  "If k<½ the derivative is negative throughout. The first trajectory arrives last. At α=π/3 the range is √3 u²/(2g)."
 ],
 "2015-1-10": [
  "Think about the rain relative to the bus. The roof sees vertical speed v sin θ. A vertical face sees the magnitude of v cos θ−u.",
  "A stationary bus collects the rain sweeping through its width times a vertical cross-section. Moving north subtracts u only from the horizontal velocity. The absolute value handles which face gets wet.",
  "Multiply by the corresponding lengths a and h. For a fixed trip divide the resulting rate by u. Below v cos θ the total always decreases with speed.",
  "Below the matching speed the expression per unit distance is v(h cos θ+a sin θ)/u−h. Its numerator is positive, so faster always helps in this interval.",
  "Above that speed the expression is h + v(a sin θ−h cos θ)/u. If the coefficient is positive choose w. If negative match the horizontal rain speed when possible.",
  "At equality all feasible speeds at least v cos θ tie. If the cap is below that threshold use w. On return the horizontal speeds add, so choose w."
 ],
 "2015-1-11": [
  "Take moments about each centre. Weight and normal forces pass through it. The two remaining forces have the same lever arm, so F₁ = F₂ = F.",
  "Resolve the pair down the plane. The two friction forces balance the total downhill weight, so 2F=(W₁+W₂) sin α.",
  "Denote the normal between the cylinders by R. The upper cylinder has W₁ sin α=R+F. On the lower one this same push acts downhill. Adding the two equations eliminates R.",
  "The contact normal is W₁ sin α−F = (W₁−W₂) sin α/2. Apply F≤μ times this normal to get μ≥(W₁+W₂)/(W₁−W₂).",
  "For the upper cylinder the plane normal is W₁ cos α−F. Insert it into F≤μ₁(W₁ cos α−F), collect F and divide by cos α to obtain the stated bound.",
  "Rearranging gives (1+μ₁)F≤μ₁W₁ cos α. Replace twice F by the total downslope weight. Thus tan α≤2μ₁W₁/[(1+μ₁)(W₁+W₂)]."
 ],
 "2015-1-12": [
  "Fix the arrival count n. Each person independently needs surgery with probability ¼. The conditional probability is C(n,r)(¼)ʳ(¾)^(n−r).",
  "The combination chooses which r people need surgery. That choice contributes one factor of a quarter for each success and three quarters for every other person.",
  "Multiply by the Poisson probability e⁻⁸8ⁿ/n! and sum from n=r. With j=n−r, factor out e⁻⁸2ʳ/r!.",
  "The remaining series is Σ6ʲ/j! = e⁶. This leaves e⁻²2ʳ/r!, a Poisson law of mean 2.",
  "Why is the conditional share a half? Divide the joint probability for counts 8 and 4 by the probability of 12 for a Poisson variable of mean 4. The exponential factors cancel, leaving 12!/(8!4!) times (2/4)¹².",
  "The two daily counts are independent with equal rates. Given a total of 12, the Monday count is binomial with 12 trials and chance ½. Thus C(12,8)/4096 = 495/4096."
 ],
 "2015-1-13": [
  "For the first six on throw n, require n−1 misses then a six. This gives (5/6)^(n−1)/6.",
  "Here is why we can ignore irrelevant rolls. Once we wait for a member of a chosen set, each member is equally likely to be next. The waiting time cannot favour one face over any other.",
  "Ignore all throws except five and six. Either can appear first with probability ½. Exactly one five before six requires five then six in this reduced sequence, giving ¼.",
  "To see both four and five before six, the six must be last among their three first appearances. By symmetry this has probability ⅓.",
  "In the reduced three-face sequence, exactly one four and one five before six allows only 4,5,6 or 5,4,6. No extra four or five can slip in. That is the overlap to subtract once.",
  "For exactly one of each, keep only four, five and six. Two orders work, each with probability 1/27. Inclusion and exclusion gives ¼ + ¼ − 2/27 = 23/54."
 ],
 "2015-2-1": [
  "Let’s turn an inequality into a graph. Define the gap f(x)=x−ln(1+x). At zero the two expressions agree. The derivative is 1−1/(1+x)=x/(1+x), positive to the right. So the gap opens upwards from zero.",
  "We want reciprocals, so use x=1/k. Then 1/k>ln(k+1)−ln k. Write just the first two differences. The positive ln 2 disappears against the next negative ln 2.",
  "Continue to k=n. Only ln(n+1)−ln 1 survives, so the sum exceeds ln(n+1). For part two the derivative of x+ln(1−x) is −x/(1−x), negative between zero and one.",
  "This time put x=1/k² for k≥2. We obtain 1/k²<ln[k²/((k−1)(k+1))]. To add the logs, multiply their inputs.",
  "The product splits into two chains. Multiplying k/(k−1) gives n, while multiplying k/(k+1) gives 2/(n+1). The partial sum starting at two is below ln(2n/(n+1)).",
  "Here is a small trap. A strict inequality can become equality in the limit. Keep the first positive gap ln(4/3)−¼. Every later partial sum stays at least this far below ln 2. Restore the initial 1 to finish."
 ],
 "2015-2-2": [
  "The third angle is π−3α. The sine rule gives AB/x = sin(3α)/sin α.",
  "Expand the triple angle to get 4 cos²α−1. Likewise AC/x = 2 cos α.",
  "Replace lengths by these ratios in the small triangles. Equal sides give equal base angles. The angle you want is π/3−α."
 ],
 "2015-2-3": [
  "Count only the triangles newly created when the longest rod is added. Fix the second length b. The smallest length must run from n−b through b−1.",
  "That gives 2b−n choices whenever positive. For 8 the count is 2+4+6=12. For 7 it is 1+3+5=9.",
  "So T₈−T₆=21. Even additions give m(m−1) at 2m, odd additions give (m−1)² at 2m−1. Sum these in pairs."
 ],
 "2015-2-4": [
  "A tangent value determines the angle only up to multiples of π. The starting value fixes f(x)=π+arctan x.",
  "For g differentiate x/(1+x²). Its turns at ±1 survive the increasing arctangent transformation.",
  "For h inspect the two sides of each pole. Shift the inverse tangent by a multiple of π to join its limiting heights continuously."
 ],
 "2015-2-5": [
  "Try subtracting arctan((m−1)/m) from arctan(m/(m+1)). The tangent subtraction formula gives 1/(2m²).",
  "Both angles are in the first quadrant and the difference is positive. That verifies the angle itself. The sum telescopes to arctan(n/(n+1)).",
  "For the triangle use tan(2α) = 2 tan α/(1−tan² α). Take tan α=1/(2n²). The limiting sum is π/4."
 ],
 "2015-2-6": [
  "Use cos² u=(1+cos 2u)/2 with u=π/4−x/2. This changes 1/(1+sin x) into half a secant squared.",
  "The inner derivative is −½. The primitive is therefore −tan u. Check the minus sign by differentiating.",
  "For the last integral reflect x to π−x. The denominator stays fixed and the two cubic numerators add to −π³. Average the two versions."
 ],
 "2015-2-7": [
  "Put the common diameter on a coordinate axis. Any centre equally far from the endpoints lies on its perpendicular bisector.",
  "For radius r and half chord a the centre offset is √(r²−a²). Equality would give coincident circles.",
  "With two prescribed chords write two distance equations for the centre. Subtract them to eliminate the squared centre coordinates, then check the remaining square is nonnegative."
 ],
 "2015-2-8": [
  "Join each centre to the intersection of the outer tangents. The radii to the touching points are perpendicular to the same line.",
  "The resulting right triangles are similar. The focus divides the centre line externally in the ratio of the radii.",
  "Write the focus vector as (r₁C₂−r₂C₁)/(r₁−r₂). Apply cyclically. For the midpoint condition impose 2Q=P+R before comparing coefficients."
 ],
 "2015-2-9": [
  "Use the pivot as the reference for both energy and moments. Light rods add no mass.",
  "Express the height of each attached mass as the vertical projection of its radius. Add their gravitational energies before maximising.",
  "Compare the initial kinetic energy with the largest possible increase in potential energy. Strict excess prevents stopping at the top."
 ],
 "2015-2-10": [
  "A shortening string of length s satisfies s²=h²+x² and s′=−V. Thus the horizontal speed is V/sin θ.",
  "Differentiate again to obtain acceleration V² cos³ θ/(h sin³ θ). The horizontal component of tension supplies this acceleration.",
  "At lift-off the vertical tension equals mg. Divide the component equations to get tan⁴ θ=V²/(gh)."
 ],
 "2015-2-11": [
  "Sketch each particle separately. The tension on a particle points along its own segment.",
  "The component of relative velocity along a taut segment vanishes. This is the derivative of the fixed length condition.",
  "Use total momentum and kinetic energy alongside that constraint. At a limiting angle distinguish a zero angular rate from zero particle speed."
 ],
 "2015-2-12": [
  "Keep only the last two tosses. They determine which pattern could finish next.",
  "For just HHT and THH, two initial heads ensure A eventually wins. Once a tail appears before that pair, the first later pair of heads completes B.",
  "So A has probability ¼ in that contest. With all patterns assign a win probability to each two-letter state and average its two successors."
 ],
 "2015-2-13": [
  "First mark the support of the annual height. Integrate the density up to the proposed protection level.",
  "Separate the fixed preparation cost from the random extra cost. An integral over heights exceeding the level accounts for the latter.",
  "Compute the second moment with the same split. A constant shifts the mean but contributes nothing to variance."
 ],
 "2015-3-1": [
  "To compare adjacent integrals use the same denominator. Subtracting leaves u²/(1+u²)^(n+1). One factor u belongs with the denominator. Its antiderivative is −(1+u²)^(−n)/(2n).",
  "Integrate by parts with the remaining u. The boundary term vanishes at zero and at infinity because n≥1. We get Iₙ−Iₙ₊₁=Iₙ/(2n). Thus every step multiplies by (2n−1)/(2n).",
  "Start from I₁=π/2 by arctangent. Multiply the odd integers through 2n−1 and divide by all the even ones through 2n. The even product is 2ⁿn!, so Iₙ₊₁=π(2n)!/[2^(2n+1)(n!)²].",
  "In J put x=1/t. The difference inside the square changes sign, so its square is unchanged. Reversing the limits leaves the extra factor 1/t². Average this version with the original.",
  "Now u=x−1/x has derivative 1+1/x². Its limits are minus infinity and plus infinity. The factor one half disappears because f(u²) is even.",
  "For the final integral divide the quartic by x² to get 1+(x−1/x)². This leaves x⁻² in the numerator, precisely our reciprocal form of J. Hence the answer is Iₙ=π(2n−2)!/[2^(2n−1)((n−1)!)²]."
 ],
 "2015-3-2": [
  "The order only needs to hold eventually. Finitely many exceptions cannot disprove it.",
  "For transitivity choose the larger of the two starting indices. Both inequalities hold from there on.",
  "For n² versus 2ⁿ, start at n=4. The factor (1+1/n)² is below 2 thereafter, so induction works."
 ],
 "2015-3-3": [
  "Find the distance from the pole to the fixed line along a ray. For a line x=a this is a sec θ.",
  "Add or subtract the fixed distance along that ray. Discard negative radii unless you explicitly change the angle by π.",
  "Split the area integral where branches start or stop. Squaring the radius gives constant, secant and secant-squared terms."
 ],
 "2015-3-4": [
  "A real monic cubic changes sign between its two tails. Continuity gives a real zero.",
  "Vieta gives a=−S₁ and 2b=S₁²−S₂. Sum the cubic equation over all three roots to obtain S₃+aS₂+bS₁+3c=0.",
  "For unit modulus roots conjugation reverses the argument. Keep angle equalities modulo a full turn."
 ],
 "2015-3-5": [
  "Start with a fraction in lowest terms. Squaring an assumed representation of √2 forces the numerator even, then the denominator even.",
  "For the cube root compare powers of 2. The equation p³=2q³ gives a multiple of three on the left and remainder one on the right.",
  "For the cube root of four that remainder becomes two. Either way equality is impossible."
 ],
 "2015-3-6": [
  "Use the sum u and sum of squares v to recover the product wz=(u²−v)/2.",
  "Both numbers are roots of t²−ut+(u²−v)/2. For real coefficients the discriminant is 2v−u².",
  "Real coefficients alone allow conjugate roots. Verify the discriminant or construct a conjugate pair before deciding."
 ],
 "2015-3-7": [
  "The operator x times differentiation preserves the power of a monomial. Applying it n times to xʳ gives rⁿxʳ.",
  "Expand (1−x)ᵐ before applying the operator. Set x=1 to recover the alternating sum.",
  "Each application removes at most one factor of 1−x. If n<m at least one remains, so the sum is zero."
 ],
 "2015-3-8": [
  "Differentiate x=r cos θ and y=r sin θ with respect to θ first.",
  "Divide the derivatives for the slope. Keep the denominator until you have checked vertical tangents.",
  "Separate the resulting radial equation. Inspect where the radial derivative vanishes and use the sign of the parameter to classify branches."
 ],
 "2015-3-9": [
  "Express the spring length using Pythagoras. Subtract its natural length before squaring for elastic energy.",
  "Conservation gives speed as a function of displacement. Travel time is the integral of reciprocal speed.",
  "Scale by the turning displacement to put the upper limit at one. Use symmetry to count all the legs of a period."
 ],
 "2015-3-10": [
  "The two masses have the same gravitational acceleration. Their centre follows a projectile path, and gravity has no moment about it.",
  "The angular velocity is constant. A quarter turn takes π divided by twice its magnitude.",
  "Insert that time in the centre’s vertical displacement, then correct for the height of the relevant end."
 ],
 "2015-3-11": [
  "Static friction must provide inward acceleration rω² for a body at radius r.",
  "Compare the required horizontal force with μ times the normal reaction. At limiting speed equality holds.",
  "For two connected masses the shared tension has the same magnitude at both ends. Use separate inward directions before combining the equations."
 ],
 "2015-3-12": [
  "The six residues of one die modulo six are equally likely. Adding any fixed residue merely permutes them.",
  "Condition on the previous sum. Each possible previous residue still gives probability 1/6 for any final residue.",
  "For a different modulus group the six faces by remainder first. Do not assume the groups still have equal size."
 ],
 "2015-3-13": [
  "In the unit square the line x+y=s cuts off area s²/2 up to s=1. Above one subtract the opposite triangle of area (2−s)²/2.",
  "For the reciprocal reverse the inequality and use s=1/t. Split at t=1 and include the lower bound t=½.",
  "The ratios X/(X+Y) and Y/(X+Y) are identically distributed and sum to one. Each mean is ½."
 ],
 "2016-1-1": [
  "Divide x^(2n+1)+1 by x+1. The quotient alternates signs from x^(2n) down to 1. Multiply back and every interior power cancels. We want the same alternating coefficients in p.",
  "For n=1 the coefficients 1,2,1 become 1,−1,1 after subtracting 3x. For n=2 start with 1,4,6,4,1 and subtract 5,5,5 in the middle.",
  "For n=3 square 1+x+x² to obtain coefficients 1,2,3,2,1. Multiply those by seven and subtract from the five middle coefficients 6,15,20,15,6. We get −1,1,−1,1,−1 as required.",
  "For n=4 try the simplest allowed input, x=1. The quotient is 1 but p is 256−9×27=13. One counterexample settles it.",
  "For x=300 and n=1 we have 301²−900, so use the difference of two squares to get 271×331.",
  "For n=3 take x=7⁷. The second term is a square since 7x=7⁸. Put A=(7⁷+1)³ and B=7⁴(7¹⁴+7⁷+1). The factors are A+B and A−B. Both exceed one since 7⁷ is much larger than 7⁴."
 ],
 "2016-1-2": [
  "The derivative of ln(x+√(1+x²)) simplifies to 1/√(1+x²). Call the logarithm L.",
  "For a polynomial P the derivative of PL is P′L + P/√(1+x²). Match the coefficient of L first.",
  "Adjust the constant in P to simplify the remaining integral. Differentiate the complete answer to check cancellation."
 ],
 "2016-1-3": [
  "Find where the expression inside the floor is an integer. These are the only possible jumps on a continuous branch.",
  "On each interval use n≤u<n+1 to replace the floor by n.",
  "At each boundary substitute the exact input separately. Compare the two one-sided limits before marking a discontinuity."
 ],
 "2016-1-4": [
  "Differentiate z/√(1+z²) to get (1+z²)^(−3/2). Now set z=y′.",
  "Constant curvature k gives y′/√(1+y′²)=kx+c. Solve for y′ and integrate once more.",
  "The equation becomes (x−a)²+(y−b)²=1/k². These are circular arcs of radius 1/abs(k), with the sign selecting the bending direction."
 ],
 "2016-1-5": [
  "Join the centres of two tangent circles. Their separation is the sum of their radii.",
  "For two circles resting on the same line the height difference is r−s. Pythagoras gives horizontal separation 2√(rs).",
  "Add the smaller horizontal spans and equate them to the larger span. Divide by the product of the square roots before simplifying."
 ],
 "2016-1-6": [
  "Parallel opposite sides give a common direction. Write CB as a scalar multiple of OA.",
  "Give the same intersection two vector expressions, one on each line. Equate coefficients of independent directions.",
  "Use a dot product to find a squared distance. This avoids treating the two basis vectors as perpendicular."
 ],
 "2016-1-7": [
  "The classes are 1 and −1 modulo four. Their union is the odd integers and their intersection is empty.",
  "Multiplication now follows the sign rule. Two members of the second class have product in the first.",
  "If using a sum of two squares, expand (ac−bd)²+(ad+bc)². Cross terms cancel, leaving (a²+b²)(c²+d²)."
 ],
 "2016-1-8": [
  "Write the constant and linear terms of the generating function separately.",
  "Multiply the recurrence by xⁿ and sum from the first valid index. A one-step shift contributes a factor x.",
  "Collect terms containing the series, then divide. Expand the first three coefficients to detect missing initial terms."
 ],
 "2016-1-9": [
  "Measure distance along the rod from A. The support is d/sin θ from A and the centre is a from A.",
  "Take moments about the rail to remove its reaction. The weight has horizontal arm d−a sin θ up to sign.",
  "When this difference changes sign the tendency to rotate reverses. Redraw the possible friction directions before applying their bounds."
 ],
 "2016-1-10": [
  "Choose a common positive direction from A towards D. The two first collisions are independent.",
  "Momentum and restitution give B speed λ(1+e)u/(λ+1), while C moves oppositely at (1+e)u/2.",
  "Use these signed velocities as inputs to the next collision. Impose zero outgoing B velocity before solving the final speed condition."
 ],
 "2016-1-11": [
  "Take ground level as zero potential. The speed just before landing satisfies v²=u²+2gh.",
  "At a proposed horizontal coordinate write height as h+xT−gx²(1+T²)/(2u²), where T is the tangent of the launch angle.",
  "Reachability is a discriminant condition. At a limiting point the two possible launch angles coincide."
 ],
 "2016-1-12": [
  "Replace Alice’s number of heads by her number of tails subtracted from n.",
  "Bob gets more heads exactly when Bob’s heads plus Alice’s tails exceed n. That total is binomial with 2n+1 fair trials.",
  "An odd number of trials cannot tie at its midpoint. Symmetry gives probability ½ for both examples and for general n."
 ],
 "2016-1-13": [
  "A single waiting time has survival probability exp(−λt). All n must exceed t for the first arrival to be later.",
  "Multiply to get exp(−nλt). The first waiting time has mean 1/(nλ).",
  "By memorylessness the next wait has rate (n−1)λ. Add the two means for the time of the second arrival."
 ],
 "2016-2-1": [
  "Call the parameters p and q. Divide y by x to see that the two rays have slopes p and q. Neither point is the origin. Perpendicular rays give pq=−1.",
  "The tangent slope at t is 3t²/(2t)=3t/2, so its equation is 2y=3tx−t³. Subtract the two tangent equations and divide by p−q. This gives 3x=p²+pq+q².",
  "Substituting back gives 2y=pq(p+q)=−(p+q). Square that to get 4y²=(p+q)²=3x−1, just as required.",
  "Where the curves themselves meet, y²=x³. So 4x³−3x+1=0. Factor as (2x−1)²(x+1). The negative root is impossible because x=t².",
  "Mark the two contacts at (½,±1/(2√2)). Draw the cusp y=±x^(3/2) starting at zero. The sideways parabola starts at (⅓,0). The factorisation shows its arms touch the cusp branches without crossing."
 ],
 "2016-2-2": [
  "Treat the expression as a polynomial in c. The proposed factor vanishes at c=a+b.",
  "Substitute that value and expand only the terms that need to cancel. Then divide by the known linear factor.",
  "For the numerical equation identify the repeated linear forms first. Check every remaining factor for real roots."
 ],
 "2016-2-3": [
  "Differentiating the truncated exponential shifts the index down one. All coefficients are positive, so a real zero must be negative.",
  "At a zero a, the derivative is −aⁿ/n!. For fixed n this has the same nonzero sign at every possible root.",
  "Two consecutive simple roots would need opposite crossing directions. Thus there is at most one. Odd degree gives one, even degree none."
 ],
 "2016-2-4": [
  "The denominator stays positive because x²+1≥2 times the absolute value of x.",
  "Rearrange to (y−1)x²+(y cos θ−sin θ)x+(y−1)=0. For y≠1 require nonnegative discriminant.",
  "The largest possible square of y cos θ−sin θ is y²+1. Equality and a repeated x root locate the extremes. Test y=1 separately."
 ],
 "2016-2-5": [
  "Write each binomial coefficient from the stated definition. Separate out-of-range indices before cancelling factorials.",
  "Products of binomial coefficients often count a choice made in stages. Identify the total chosen and the size of one group.",
  "Sum over every feasible split once. Check the endpoint terms against the definition."
 ],
 "2016-2-6": [
  "Put x=cos θ. Then (1−x²)(dy/dx)² becomes (dy/dθ)².",
  "The function cos(kθ) has the right value at zero and satisfies the transformed equation. Use the intended nonconstant branch.",
  "Composition multiplies angles. Alternatively differentiate the composite and substitute the two original identities before checking x=1."
 ],
 "2016-2-7": [
  "Set u=a−x. The reversed limits cancel the minus sign from dx.",
  "Add the reflected and original integrands. If the numerator terms rebuild the denominator the integral reduces to half the interval length.",
  "For sine and cosine use the complementary angle. Remember to transform the extra factor x as well."
 ],
 "2016-2-8": [
  "The integral of x⁻² from m−½ to infinity is 1/(m−½).",
  "Over the unit interval centred at r the integral is 1/(r²−¼). Compare this with 1/r².",
  "Subtract the two fractions before estimating. The resulting difference contains the fourth power needed in the final bound."
 ],
 "2016-2-9": [
  "Separate the short impact from the longer motion afterwards. During an isolated impact balance total momentum.",
  "Use the common velocity only after the objects move together. Translational kinetic energy need not be conserved in impact.",
  "For the later motion work against resistance equals the loss of kinetic energy. Keep the two stages distinct."
 ],
 "2016-2-10": [
  "Uniform wire means mass proportional to length. Replace each side by its midpoint carrying that side’s mass.",
  "Use symmetry to put the centre on the angle bisector. Average the midpoint positions with length weights.",
  "Take moments about a contact, then apply the friction bound. Check which way the wire would slip."
 ],
 "2016-2-11": [
  "Draw the common normal at impact. Resolve each incoming velocity into normal and tangential parts.",
  "For smooth contact the tangential components are unchanged. Combine normal momentum with restitution.",
  "Reassemble the outgoing vector before comparing directions. The target must lie on the forward ray."
 ],
 "2016-2-12": [
  "Expand the union by adding single events, subtracting pair intersections and restoring triples.",
  "If j specified objects are fixed, the remaining n−j can be arranged in (n−j)! ways. Choose the fixed positions in C(n,j) ways.",
  "Divide by n! to get the alternating terms 1/j!. Subtract the union probability from one for no fixed positions."
 ],
 "2016-2-13": [
  "Use the ratio of successive binomial probabilities to locate the highest bar.",
  "Near the centre approximate an individual probability by a normal density times the unit bar width. Use the correct variance.",
  "Equate the approximation to the exact factorial expression. Keep the square root factor when rearranging for Stirling’s approximation."
 ],
 "2016-3-1": [
  "Complete the square. Put z=x+a and h=b−a²>0. Now the denominator is (z²+h)ⁿ. For n=1 take z=√h tan u. The secant squares cancel, leaving du/√h between −π/2 and π/2.",
  "Thus I₁=π/√h. For the recurrence differentiate z/(z²+h)ⁿ. Its values at both infinite limits are zero, so the integral of its derivative vanishes.",
  "That derivative is 1/(z²+h)ⁿ−2nz²/(z²+h)^(n+1). Replace z² by (z²+h)−h. On integration this gives 0=(1−2n)Iₙ+2nh Iₙ₊₁.",
  "For the induction step multiply by (2n−1)/(2nh). The ratio of consecutive central binomial coefficients is (2n)(2n−1)/n². Dividing this by 4h gives exactly our multiplier.",
  "Since the base case agrees, Iₙ=π C(2n−2,n−1)/[4^(n−1) h^(n−½)]. Substitute h=b−a² to finish."
 ],
 "2016-3-2": [
  "For the sideways parabola the chord through p,q is (p+q)y=2x+2apq.",
  "Allow q to approach p to obtain the tangent x=py−ap². Two tangents meet at (apq,a(p+q)).",
  "Translate any distance restriction into a bound on the second coordinate. Keep vertical chords in the calculation without dividing by p+q."
 ],
 "2016-3-3": [
  "Look for an antiderivative eˣR(x). Its derivative is eˣ(R+R′).",
  "A simple pole in R gives a double pole in R′. This suggests a term A/(x+1) plus a polynomial.",
  "Clear the denominator and compare coefficients. A final derivative checks both the pole and the polynomial part."
 ],
 "2016-3-4": [
  "The numerator of the difference is xʳ(x−1). Divide out the common factor to expose adjacent terms.",
  "Sum only to N first. Everything in the middle cancels, leaving the first term minus the final shifted one.",
  "For hyperbolic functions use sech y=2/(eʸ+e⁻ʸ). Choose the decaying exponential so the final limit is immediate."
 ],
 "2016-3-5": [
  "Expand (1+x) to the given power both directly and as a product of smaller powers.",
  "Compare one coefficient. The indices in each product term must add to the requested degree.",
  "For an upper bound evaluate the full positive expansion at one. Omitting a positive term makes the inequality strict."
 ],
 "2016-3-6": [
  "Expand R sinh(x+γ). Matching coefficients gives R cosh γ=A and R sinh γ=B.",
  "Subtract squares to obtain R²=A²−B². Check the sign and whether a cosh representation is needed instead.",
  "At contact the two values and slopes agree. Solve these equations together before eliminating the shift."
 ],
 "2016-3-7": [
  "Factor zⁿ−1 over the roots of unity. Cancel z−1 before putting z=1.",
  "The geometric sum on the left becomes n. The right becomes the product of 1−ωʲ for j=1 through n−1.",
  "Taking moduli converts each factor into a chord length, so their product is n."
 ],
 "2016-3-8": [
  "Replace x by −x. This gives two equations in f(x) and f(−x).",
  "Subtract (1−x) times the second from the first. This leaves x²f(x)=x³. At zero the original equation gives f(0)=0.",
  "For the next transformation compute K(K(x)) first. A finite cycle gives a closed system of equations."
 ],
 "2016-3-9": [
  "Draw the displacement from equilibrium and label the new lengths of the stretched segments.",
  "Each elastic tension is modulus times extension divided by natural length. Resolve along the displacement.",
  "Keep only first-order terms. If acceleration is −Cx the period is 2π/√C, provided C is positive."
 ],
 "2016-3-10": [
  "Choose axes along and perpendicular to the inclined plane. Gravity has components g sin α and g cos α in magnitude.",
  "The normal displacement determines each return time. Restart the clock at each contact.",
  "Substitute those times in the along-plane displacement. Check that the resulting contact points lie on the required part of the plane."
 ],
 "2016-3-11": [
  "Constant engine power means drive force P/v. Terminal speed fixes the linear resistance coefficient at P/(16U²).",
  "Write acceleration as v dv/dx. For linear resistance the distance integral becomes 16mU²/P times the integral of v²/(16U²−v²).",
  "Scale speeds by 4U. Below terminal speed the quadratic drag law gives less resistance at the same speed, hence a shorter acceleration distance."
 ],
 "2016-3-12": [
  "For the binomial count the mean is 20n and variance 16n. The standard deviation is 4√n.",
  "Divide the specified deviation by 4√n before applying Chebyshev. Subtract the tail bound from one for a central probability.",
  "For the factorial sum recognise Poisson probabilities after multiplying by e⁻ⁿ. Translate the cutoff into standard deviations."
 ],
 "2016-3-13": [
  "Subtracting a constant leaves X minus its own mean unchanged. All central moments are therefore translation invariant.",
  "Centre each independent summand before expanding the fourth power. Terms involving a lone first power average to zero.",
  "The fourth moment becomes nμ₄+3n(n−1)σ⁴. Divide by n²σ⁴ and subtract three to obtain κ/n."
 ],
 "2017-1-1": [
  "The substitution looks surprising until we clear the tangent. Multiply top and bottom by cos x. The denominator becomes x sin x+cos x, whose derivative is x cos x because the sine terms cancel. Answer ln|x sin x+cos x|+C.",
  "For cotangent multiply by sin x. The denominator x cos x−sin x differentiates to −x sin x. The minus sign makes the answer −ln|x cos x−sin x|+C.",
  "Next differentiate x sec²x−tan x. The two secant squared terms cancel, leaving 2x sec²x tan x. That is twice the numerator. Integrate to ½ln|x sec²x−tan x|+C.",
  "For the final expression use u=x−sin x cos x. Its derivative is 2sin²x. The numerator contains x sin x cos x, suggesting we try differentiating cos²x/u.",
  "The quotient rule gives [−2sin x cos x (x−sin x cos x)−2cos²x sin²x]/u². The last terms cancel. The answer is −cos²x/[2(x−sin x cos x)]+C."
 ],
 "2017-1-2": [
  "Integrate 1/t≤1 from 1 to x for x≥1. This gives ln x≤x−1 with equality only at one.",
  "For x below one the pointwise inequality reverses, but so do the limits. The same logarithmic bound survives.",
  "Choose substitutions that produce the logarithm in the question. Check the sign before dividing by a logarithm."
 ],
 "2017-1-3": [
  "Use the coordinates to write the chord as (p+q)y=2x+2apq.",
  "The tangent at p is its limiting case x=py−ap². Its intersection with the tangent at q is (apq,a(p+q)).",
  "For areas subtract the coordinates of one vertex from the other two. Factor parameter differences out of the determinant before comparing."
 ],
 "2017-1-4": [
  "Complete the square. The expression 1+r+r² equals (r+½)²+¾.",
  "On −1<r<1 the minimum is attained at −½. The upper limit 3 is approached but never reached.",
  "Solve the quadratic for the two possible r values and discard any outside the interval. Convert back using r=1−1/S."
 ],
 "2017-1-5": [
  "Put the centre at the origin. Resolve each radius into components along the two perpendicular rectangle directions.",
  "Use sine and cosine of one angle to write the two sides, then multiply to form the area.",
  "Combine products using double angles. Compare the symmetric position at half the sector angle with both boundary positions."
 ],
 "2017-1-6": [
  "Assume the desired zero does not exist. A continuous function cannot then take both signs on the interval.",
  "Use one known nonzero value to fix the sign. Track how the other stated conditions transform it.",
  "Find the two opposing signs explicitly and use the intermediate value theorem on that smaller interval."
 ],
 "2017-1-7": [
  "The centre of an equilateral triangle lies one third of its altitude from the base. Its perpendicular offset is therefore side length divided by 2√3.",
  "Construct each centre from its side midpoint with an outward perpendicular. Use a consistent orientation around ABC.",
  "Compare squared distances to eliminate square roots. When proving an equivalence check the equal-sided case in the reverse direction."
 ],
 "2017-1-8": [
  "Insert a+2b and 2a+5b into the invariant. Expansion leaves a²+2ab−b². At (1,2) this is one.",
  "Rearrange as (a+b)²−2b²=1. Thus (a+b)/b is just above √2, and 2b/(a+b) lies below it.",
  "Iteration gives (5,12) then (29,70). Their last sum is 99. Hence 140/99 < √2 < 99/70."
 ],
 "2017-1-9": [
  "Eliminate time at horizontal distance d. The target equation is d tan β=d tan α−gd² sec²α/(2u²).",
  "To minimise u² maximise cos²α(tan α−tan β). Multiply by cos β to get cos α sin(α−β).",
  "Product to sum leaves a variable sine of 2α−β. It peaks at π/2, so α=π/4+β/2."
 ],
 "2017-1-10": [
  "At each impact call the incoming speed v. Use momentum and the relative separation speed ev to find both outgoing velocities.",
  "The next incoming speed is the speed just transferred to the stationary neighbour. Keep the mass ratio visible.",
  "For infinitely many collisions sum the kinetic energies retained by the particles already struck. Include the moving front until its energy tends to zero."
 ],
 "2017-1-11": [
  "Draw the vertical through the centre of the cube. On the slope that vertical meets the base downhill of the midpoint.",
  "At impending toppling the support reaches an edge. Take moments there to eliminate its force.",
  "For the rod use its midpoint for the weight. Check the friction condition independently because sliding and tipping have different tests."
 ],
 "2017-1-12": [
  "For the counting argument imagine N independent labels drawn from N equally likely labels. Fix one label and count its appearances.",
  "The chance the label never occurs is (1−1/N)ᴺ. The chance of any occurrence follows by subtraction from one.",
  "For the limiting calculation take logarithms. N ln(1−1/N) tends to −1, so the empty-label probability tends to 1/e."
 ],
 "2017-1-13": [
  "Use the number of slices left as the state. The next snack reduces it by one or two.",
  "Condition on that first decision. A probability obeys a weighted average of the two smaller states. A count of snacks also includes the current snack.",
  "Work out states zero and one directly. Test the resulting formula at two before trusting the recurrence."
 ],
 "2017-2-1": [
  "Integrate by parts, differentiating arctan x and integrating xⁿ. The lower boundary vanishes. At one we get π/[4(n+1)]. Multiply by n+1 to leave π/4 minus the integral of x^(n+1)/(1+x²).",
  "For n=0 the integral is ½ln 2. Therefore I₀=π/4−½ln 2. Now add the formula at n and n+2. The two numerators combine to x^(n+1)(1+x²).",
  "Cancel the denominator and integrate. We have (n+3)Iₙ₊₂+(n+1)Iₙ=π/2−1/(n+2). Apply this at zero and two, then subtract. It gives 5I₄=I₀+¼, so I₄=(π+1−2ln 2)/20.",
  "Let A=I₀. The proposed alternating correction at n=1 is −½(−1+½)=¼, matching the value we just found.",
  "Subtract the recurrence at 4n from that at 4n+2. The change in the weighted integral is 1/(4n+2)−1/(4n+4). These are exactly the next two terms of the alternating correction. Induction completes the proof."
 ],
 "2017-2-2": [
  "Substitute the fraction into itself and clear the inner denominator. The new numerator is (a²−1)x−a−b.",
  "The denominator is (a+b)x+b²−1. If a+b=0 this becomes the identity wherever both iterations are defined.",
  "Apply the same test to the twice-iterated map for period four. Exclude fixed points and two-cycles if the period must be exact."
 ],
 "2017-2-3": [
  "For sin y=sin x, either y=x+2kπ or y=π−x+2kπ. Clip each line to the given square and include isolated corners.",
  "In the half-amplitude case differentiate to get y′=cos x/(2 cos y). On the first branch use the positive square root for cos y.",
  "Reflect using sine symmetry. For the doubled version swap the axes of the preceding sketch."
 ],
 "2017-2-4": [
  "To bound the integral of √sin x above use the two factors one and √sin x.",
  "Schwarz gives its square at most (π/2) times the integral of sin x, which is π/2 in total.",
  "For a lower bound put a known integral on the left. Split its integrand so one squared factor on the right is √sin x."
 ],
 "2017-2-5": [
  "At parameter p the tangent slope is 1/p, so the normal slope is −p.",
  "The chord from p to n has slope 2/(p+n). Equating gives n=−p−2/p.",
  "When minimising a distance use its square. Check whether the endpoint at the origin was excluded by an earlier division."
 ],
 "2017-2-6": [
  "Rationalise √(r+1)−√r. Its denominator lies between 2√r and 2√(r+1).",
  "Use the neighbouring differences to sandwich 1/√r, then sum. All interior radicals cancel.",
  "For a sharper constant compare consecutive values of the proposed error. Check the first value as well as its limiting direction."
 ],
 "2017-2-7": [
  "Take logarithms. Comparing xˣ with x reduces to the sign of (x−1)ln x, positive on either side of one.",
  "For 0<x<1 the exponential with base x decreases in the exponent. Use x<f(x)<1 to obtain x<g(x)<f(x).",
  "At one all agree. Beyond one the base is increasing in the exponent. Differentiate the logarithms to locate turns."
 ],
 "2017-2-8": [
  "Put the origin at a common reference point and express each side as a difference of position vectors.",
  "Convert length conditions into squared norms. Subtract to cancel the shared quadratic term.",
  "The final target is (P−C)·(B−A)=0. Expand only until the earlier dot products appear."
 ],
 "2017-2-9": [
  "Join the cylinder centres to each other and to the contacts. Every normal through a centre has zero moment there.",
  "Taking moments relates the friction magnitudes. Resolve the remaining forces using the angle of the centre line.",
  "Apply limiting friction only where justified. Substitute the geometrical relation between separation and radius after bounding the sine."
 ],
 "2017-2-10": [
  "Use v²=2ax over the accelerating half. Over the other half replace x by remaining distance.",
  "Work equals the integral of driving force over distance. Constant resistance contributes 2Rd across the trip.",
  "During slowing the required engine force can reach zero. Split there so braking is not counted as negative fuel use."
 ],
 "2017-2-11": [
  "Eliminate time and write the height as a quadratic in horizontal distance.",
  "Evaluate at each wall separately. Clearing a wall requires height above 2a, while a collision requires height between ground and the wall top.",
  "Intersect the permitted launch-angle intervals. Check endpoints separately for a grazing trajectory."
 ],
 "2017-2-12": [
  "Independence means the joint count probability is the product of two Poisson probabilities.",
  "For a fixed total n substitute Y=n−X. Dividing by the Poisson probability with mean λ+μ gives a binomial law with parameter λ/(λ+μ).",
  "If each caught at least one, remove the two endpoint counts and renormalise."
 ],
 "2017-2-13": [
  "The important difference is what happens to a wrong key. Track how many possible keys remain after each failure.",
  "Without replacement the correct position is uniform. With complete replacement each independent trial succeeds with probability 1/n.",
  "For changing success probabilities multiply the failure probabilities first. Sum the resulting tail probabilities to get the mean waiting time."
 ],
 "2017-3-1": [
  "Write Bₙ=1/C(n+r−1,r). The ratio Bₙ₊₁/Bₙ is n/(n+r), so Bₙ−Bₙ₊₁=rBₙ/(n+r). Multiplying by (r+1)/r gives the required reciprocal.",
  "Sum up to N first. Everything cancels except (r+1)(B₁−Bₙ₊₁)/r with the last index N+1. Since B₁=1 and the final term tends to zero, the infinite sum is (r+1)/r.",
  "Take r=2 and remove the first term 1 to get ½. For the inequalities observe 1/C(n+1,3)=6/[n(n²−1)], which exceeds 6/n³.",
  "For the second comparison combine the fractions. We get 120(n²−5)/[n(n²−1)(n²−4)]. It lies below 120/n³ because n²(n²−5) is four less than (n²−1)(n²−4).",
  "From n=3 the sums of the two reciprocal binomial coefficients are ½ and 5/4 respectively, the latter by taking r=4 with a shifted index. Thus the cubic tail lies between (10−5/4)/120 and 1/12.",
  "Add 1+1/8. This gives 115/96 and 116/96. Strictness survives because even the first comparison in each series has a positive gap."
 ],
 "2017-3-2": [
  "For a rotation about a translate the centre to zero, multiply by a unit complex number u, then translate back.",
  "This gives R(z)=uz+(1−u)a. Substitute the other transformation into this expression, then reverse the order.",
  "Compare constant terms as well as coefficients. Two nontrivial rotations commute when their centres agree."
 ],
 "2017-3-3": [
  "The three paired products together contain every distinct pair of roots once. Their sum is q, so the cubic coefficient A is −q.",
  "Choose a root of the resolvent representing αβ+γδ. These two products have product s and known sum.",
  "Recover the paired sums from the quartic coefficients. Then solve two quadratics and multiply back to verify."
 ],
 "2017-3-4": [
  "Take logarithms of the geometric mean. The key identity is y ln F(y)=∫₀ʸ ln f(x) dx.",
  "Differentiate both sides to obtain ln f(y)=ln F(y)+yF′(y)/F(y).",
  "Substitute the specified form of F and exponentiate. Verify the recovered function in the integral to check the constant."
 ],
 "2017-3-5": [
  "Convert x and y to r cos θ and r sin θ. Keep the pole as a possible solution before cancelling r.",
  "For intersections away from the pole equate radii on a shared ray. Check the angular intervals of both curves.",
  "Split the area where the outer boundary changes. Each contribution is half the integral of the difference of squared radii."
 ],
 "2017-3-6": [
  "Work directly with T′(x)=1/(1+x²). The derivative of T(x)+T(1/x) vanishes for x positive.",
  "Evaluate the constant at infinity to get T∞. At x=1 this gives T(1)=T∞/2.",
  "For a double argument differentiate T(2x/(1−x²)) on 0<x<1. Its derivative equals 2T′(x). At √2−1 the argument is one."
 ],
 "2017-3-7": [
  "The two rational coordinates satisfy the ellipse because (1−t²)²+4t²=(1+t²)².",
  "The tangent at (u,v) has equation ux/a²+vy/b²=1. Insert the parameter before intersecting two tangents.",
  "Use the sum and product of those parameters to eliminate them. Test the resulting locus in the original distance condition."
 ],
 "2017-3-8": [
  "Write each term as a difference of consecutive partial sums times the other factor.",
  "Shift one sum by one place. Collect the two endpoint terms before combining the middle differences.",
  "For the trigonometric application use twice cosine times sine as a difference of sines. Adjacent angles then cancel."
 ],
 "2017-3-9": [
  "The spring stores energy according to its extension from length a. The force acts along the line of centres.",
  "Use separate motion equations along the table and beyond the edge. Give both particles consistent positive directions.",
  "At the specified instant substitute the actual extension in the energy equation. Do not assume both speeds agree for an elastic link."
 ],
 "2017-3-10": [
  "The rod’s moment of inertia about P is m(3a)²/3. If the particle stays attached it adds mℓ².",
  "The initial torque is mg(3a/2+ℓ). Multiply the angular acceleration by ℓ to obtain the downward acceleration at contact.",
  "This exceeds g when ℓ>2a. The rod would need to pull the particle down, so contact is lost."
 ],
 "2017-3-11": [
  "Track the truck and each incoming mass over one short transfer. Conserve horizontal momentum through that event.",
  "Calculate the new kinetic energy separately. Sticking does not conserve kinetic energy.",
  "Sum the stage differences and leave the final residual term visible. Its sign gives the strict comparison."
 ],
 "2017-3-12": [
  "Sum k(x+y) over the full grid. The normalising constant is 1/[n²(n+1)].",
  "Summing over y gives (2x+n+1)/[2n(n+1)]. By symmetry Y has the same marginal.",
  "Conditionally the weights for Y are proportional to x+y. Increasing x flattens the upward bias, decreasing its conditional mean. This gives negative covariance for n>1."
 ],
 "2017-3-13": [
  "Write X−x=(X−μ)+(μ−x). The cross term has expectation zero.",
  "Therefore V(x)=σ²+(x−μ)². Substituting a random X now gives Y=σ²+(X−μ)².",
  "Taking expectation gives 2σ². For any higher moment expand the centred expression before using the specified distribution."
 ],
 "2018-1-1": [
  "Remove the common factor x after recording the origin. The remaining equation is (b−x)²=a². Hence P=(b−a,a²(b−a)) and Q=(b+a,a²(b+a)).",
  "The derivative is (b−x)(b−3x). Mark a maximum at b/3 and a minimum at b, where the cubic touches the axis. The line passes through the origin with positive slope a².",
  "At P the slope is a(3a−2b). Subtract slope times b−a from the height to get intercept 2a(b−a)². So y=a(3a−2b)x+2a(b−a)².",
  "Write d=b−a. On [0,d] the curve is higher. The gap factors as x(d−x)(d+2a−x). Integrate x(d−x)² and 2ax(d−x) separately.",
  "The two integrals give d⁴/12 and ad³/3. Thus S=d³(b+3a)/12. Triangle OPR has base 2ad² on the vertical axis and perpendicular height d, giving T=ad³.",
  "Compare by subtraction. S−T/3=d³(b−a)/12=d⁴/12, strictly positive."
 ],
 "2018-1-2": [
  "Start with bˣ=c. Taking natural logs gives x=ln c/ln b.",
  "Put every comparison in the same base before multiplying inequalities. A logarithm of a base below one is negative.",
  "Keep rational upper and lower estimates exact. Check that the denominator estimate goes in the correct direction."
 ],
 "2018-1-3": [
  "The horizontal distances from P to the endpoints give tan α=y/(x+a) and tan β=y/(2a−x) in the acute case.",
  "Replace tan β with 2 tan α/(1−tan² α). Cancel y since it is positive.",
  "After clearing denominators y²=(x+a)²−2(x+a)(2a−x)=3(x²−a²). Retain the original angle restrictions."
 ],
 "2018-1-4": [
  "Use u=ln x so dx/x becomes du. The integrand reduces to 1/u−2u+u³.",
  "Its primitive is ln abs(u)−u²+u⁴/4. Evaluate the reference value separately on each side of x=1.",
  "For the sketch the squared factor vanishes at e and 1/e without changing sign. The sign of the slope is determined by ln x."
 ],
 "2018-1-5": [
  "A polynomial that vanishes at four distinct inputs contains their four linear factors.",
  "If the given remainders are nonzero, subtract the simpler function that already matches them. Factor the difference.",
  "Evaluate at zero to turn the constant coefficient into a product. Use the required ordering to avoid counting permutations."
 ],
 "2018-1-6": [
  "Multiply the sine sum by twice the sine of half the common angle step.",
  "Each product becomes a difference of neighbouring cosines. Write out the first two to see the cancellation.",
  "Divide only if the multiplier is nonzero. Use the endpoint expression to compare the sums at n and 2n."
 ],
 "2018-1-7": [
  "Write x=(pz+q)/(z+1). Multiply the cubic by (z+1)³ before expanding.",
  "The mixed terms cancel. The remaining expression factors as (p−q)²(pz³+q).",
  "Solve for z and substitute back. Check a zero parameter or repeated-root case directly if a division ceases to be valid."
 ],
 "2018-1-8": [
  "Differentiate s³+c³. The two terms 3s²c² and −3c²s² cancel, so the initial values give one.",
  "With u=s(x), du/dx=c²=(1−u³)^(2/3) on the real branch.",
  "For other powers differentiate a product such as s times a power of c. Use the invariant to express the result in a single variable."
 ],
 "2018-1-9": [
  "Break the journey at the lights. Choose a downhill positive direction on the first section and account for the reversed slope on the second.",
  "Express each moving time in terms of the same unknown, adding any waiting interval only once.",
  "Differentiate total time. Check whether the stationary choice satisfies the arrival constraint before comparing endpoints."
 ],
 "2018-1-10": [
  "Start with the complete train. The coupling forces are internal and disappear when you add the horizontal equations.",
  "Find acceleration using the total drive, resistance and mass. Then isolate the vehicles to one side of a coupling.",
  "Write the same acceleration for this group. A negative tension means the coupling is in compression."
 ],
 "2018-1-11": [
  "Draw the horizontal through A and the inclined line through O. Keep the angle to the plane distinct from the angle to the horizontal.",
  "Resolve weight along and across the plane. Draw friction opposite the possible motion along the plane.",
  "At the boundary between the two angle ranges reconsider the direction of slipping. The magnitude bound is unchanged."
 ],
 "2018-1-12": [
  "For one toss condition on which coin was selected. With equal selection weights the head probability is the average of the three biases.",
  "For two tosses distinguish reusing a coin from drawing again. Averaging squares and squaring an average generally differ.",
  "Their difference is the mean squared deviation from the common average, zero only for identical biases."
 ],
 "2018-1-13": [
  "List the possible outcomes of one question for each candidate. Mark which choices can be eliminated before guessing.",
  "If the success chance stays constant and questions are independent, use the binomial distribution with five trials.",
  "Sum exactly the scores that pass. If confidence varies by question, condition on the known answers before applying the binomial model."
 ],
 "2018-2-1": [
  "The constant term rules out zero. Divide the quartic by x⁴ and read the terms backwards. This proves reciprocal pairing, including multiplicities.",
  "A single distinct root must be its own reciprocal, hence 1 or −1. Expanding (x−1)⁴ and (x+1)⁴ gives (a,b)=(−4,6) or (4,6).",
  "With three distinct roots, one root occurs twice. Its reciprocal must also occur twice, so it must be the same root. Substituting −1 or 1 yields b=2a−2 or b=−2a−2.",
  "When b=2a−2 the factorisation is (x+1)²[x²+(a−2)x+1]. The two other roots are (2−a±√(a²−4a))/2. For distinct real roots require a<0 or a>4.",
  "When b=−2a−2 the factors are (x−1)²[x²+(a+2)x+1]. We need a<−4 or a>0. In both branches the remaining quadratic has two distinct reciprocal roots, neither a fixed point. These conditions suffice."
 ],
 "2018-2-2": [
  "A concave graph lies above its chords. Apply the chord inequality twice to reach a three-term average.",
  "Use f(x)=ln(sin x) for angles between zero and π. Its second derivative is −1/sin²x.",
  "The average angle is π/3. Exponentiate the bound to obtain (√3/2)³=3√3/8, attained by the equilateral triangle."
 ],
 "2018-2-3": [
  "Replace x by π/2−x. The tangent becomes its reciprocal.",
  "The two versions of 1/(1+tanᵏ x) add to one. Both integrals are equal when the endpoints sum to π/2.",
  "The required integral is half the width. From π/6 to π/3 the result is π/12."
 ],
 "2018-2-4": [
  "Let u=(x+y)/2 and v=(x−y)/2. Then the expression becomes 2 cos u cos v−2 cos²u+1.",
  "For a fixed u its maximum occurs when cos v matches the sign of cos u. Put t equal to the magnitude of cos u.",
  "Now 1+2t−2t²=3/2−2(t−½)². Equality needs both t=½ and the correct extreme value of cos v."
 ],
 "2018-2-5": [
  "Use xᵖ=exp(p ln x). Subtract the two series before dividing by ln x so their constant terms cancel.",
  "Repeated integration by parts gives the integral of (ln x)ⁿ on [0,1] as (−1)ⁿn!.",
  "The two remaining series are logarithms. The result is ln((1+p)/(1+q)). Equal parameters give zero as a check."
 ],
 "2018-2-6": [
  "Once n≥5 the factorial is divisible by five, so n!+5 cannot be prime.",
  "For n=1,2,3,4 the values are 6,7,11,29. Keep the last three.",
  "For the factorial product apply the provided large-n bounds first. Check smaller n with successive factorial ratios instead of expansive products."
 ],
 "2018-2-7": [
  "Let the two side points be scalar multiples of the corresponding position vectors.",
  "Write Q as a weighted average along AN and again along BM. Match coefficients of the two independent basis vectors.",
  "To interpret an inequality geometrically, determine which side of the boundary line the resulting weights place Q on."
 ],
 "2018-2-8": [
  "Put v=√y. On a positive branch cancel v to get 2v′=α−βv.",
  "The solution leaving zero immediately is v=(α/β)(1−exp(−βt/2)). Square to recover y.",
  "For exponent 2/3 use the cube root and replace 2 by 3. Check the zero solution separately because cancellation removed it."
 ],
 "2018-2-9": [
  "Use energy before impact to find the speed at the meeting point from the vertical drop.",
  "Resolve along the wire at contact. The smooth constraint supplies no impulse in that direction.",
  "For equal masses the sum of signed tangential speeds stays fixed. Divide the separation speed by the approach speed to obtain restitution."
 ],
 "2018-2-10": [
  "Locate the natural-length position before writing a force equation. An elastic string pulls only while stretched.",
  "In the taut phase measure displacement from the equilibrium point. Hooke’s law makes acceleration proportional to displacement with opposite sign.",
  "Split the return journey wherever the string slackens. Match speeds at the transition and sum the times."
 ],
 "2018-2-11": [
  "Draw separate normal reactions at the two wheels. Their sum is the weight while both wheels touch.",
  "About the centre of mass the driving force has a moment because it acts below the centre. Balance this against the normal moments.",
  "At the limiting acceleration one normal falls to zero. Check that neither reaction would need to be negative."
 ],
 "2018-2-12": [
  "For the probability calculation represent each independent toss by H or T. Write q=1−p.",
  "A run of r heads followed by a tail has probability pʳq. The tail is essential when counting an exact run.",
  "Check the distribution by summing q times the geometric series. The total is one."
 ],
 "2018-2-13": [
  "Use four states, one for each child holding the parcel. A state’s next probability comes from children who can pass to it.",
  "Start with the specified holder having probability one. Apply a single transition to check the direction of every coefficient.",
  "Add and subtract opposite-state equations to simplify the recurrence. Check the total probability remains one."
 ],
 "2018-3-1": [
  "Differentiate f. The result is (β+1)(β²−β+2)/β³. The quadratic is positive, so the only turning point is a maximum at (−1,−1). Both sides fall to minus infinity at zero. Both outer branches approach the line y=β.",
  "For g the derivative is (β−1)²(β+2)/β³. On the negative side the maximum is (−2,−15/4). On the positive side the graph increases through a horizontal inflection at (1,3). The asymptotes are unchanged.",
  "The sum of the roots is −α and the product is β. Our expressions are −α+1/β and β−α/β. If the first equals −1 then α=1+1/β, so the second equals f(β).",
  "Real roots require α²−4β≥0. Multiply by β² and factor. We need (1−β)(4β²+3β+1)≥0, so β≤1. On the negative branch the maximum is −1. On the positive branch f increases up to f(1)=−1.",
  "If the first expression is 3 we have α=1/β−3 and the target is g. The discriminant now gives (1−β)²(1−4β)≥0. Hence β≤¼ or β=1.",
  "Both the negative peak and g(¼) are −15/4. But the isolated input β=1 gives 3, attained when both roots are one. That isolated possibility is the key to the maximum."
 ],
 "2018-3-2": [
  "Start from z′=−2xz. Differentiating the quotient defining yₙ yields yₙ′=2xyₙ−yₙ₊₁.",
  "Apply the product rule repeatedly to z′. Only the first two derivatives of the linear factor contribute, giving yₙ₊₁=2xyₙ−2nyₙ₋₁.",
  "Substitute this recurrence into the target difference. Reduce the index until the initial positive term is reached."
 ],
 "2018-3-3": [
  "Try y=xʳ. The coefficient becomes (r−p)²−q². This immediately gives the two powers p+q and p−q.",
  "When q=0 the powers coincide. Use xᵖ ln x as the second solution on the positive axis.",
  "For a forcing power matching a root multiply the trial by ln x. A double root needs its square."
 ],
 "2018-3-4": [
  "Use x²/a²−y²/b²=1. The tangent at (u,v) is ux/a²−vy/b²=1.",
  "Substitute the coordinates of a point through which both tangents pass. Express the tangent condition as a quadratic in slope.",
  "For perpendicular tangents the product of the slopes is −1. Comparing coefficients yields the circle x²+y²=a²−b²."
 ],
 "2018-3-5": [
  "Compare successive means after isolating the newest positive term. Keep the normalising factors n and n−1 visible.",
  "A useful nonnegative difference is the sum of squared deviations from the arithmetic mean.",
  "For equality every nonnegative contribution must vanish. Trace this back through the induction to force all original inputs equal."
 ],
 "2018-3-6": [
  "Three collinear points give a real quotient of their complex differences. Its conjugate therefore equals itself.",
  "Cross-multiply before expanding to avoid dividing by a possibly vanishing coordinate.",
  "On the unit circle replace each conjugate by the reciprocal. Combine q and its conjugate to recover twice its real part."
 ],
 "2018-3-7": [
  "Extract the imaginary part of the multiple-angle expansion. Division by sin θ is allowed only off its zeros.",
  "Turn the resulting expression into a polynomial whose roots correspond to the indicated angles. Compare coefficients to obtain a finite sum.",
  "Bound the trigonometric terms by reciprocal squares before taking the limit. The squeeze gives π²/6."
 ],
 "2018-3-8": [
  "Where the fractional part is constant in form, replace it by the argument minus its floor.",
  "For a reciprocal argument use intervals between consecutive reciprocal integers. Reverse endpoints carefully.",
  "Integrate each piece against 1/(1+x). Combine neighbouring logarithms before taking the limit of the partial sums."
 ],
 "2018-3-9": [
  "Choose positive velocity towards the wall. An incoming particle moving away has negative signed velocity.",
  "Use conservation of momentum and restitution at each collision. Reverse the wall-bound velocity according to its wall impact rule.",
  "Write the new incoming velocity as a recurrence. Its sign tells you when the assumed sequence of encounters stops."
 ],
 "2018-3-10": [
  "Find the distance from the pivot to the centre. Add mass times that distance squared to the central moment of inertia.",
  "Take moments about the pivot. Its reaction contributes no torque.",
  "Replace sin θ by θ for small angles. Read off squared angular frequency from the coefficient of the restoring term and use 2π/ω."
 ],
 "2018-3-11": [
  "During taut motion the speed follows from the vertical rise. The radial acceleration is speed squared divided by string length.",
  "The string can pull but cannot push. Use zero tension to identify the transition to free flight.",
  "Launch the subsequent parabola along the tangent with that speed. Keep only an angle satisfying the original acute-angle condition."
 ],
 "2018-3-12": [
  "The kth smallest value is at most y when at least k of the n samples fall below y.",
  "The count below y is binomial with success probability y. Differentiate its upper tail to get a density proportional to y^(k−1)(1−y)^(n−k).",
  "The n points divide the interval into n+1 exchangeable gaps. Each has mean 1/(n+1), so E(Yₖ)=k/(n+1)."
 ],
 "2018-3-13": [
  "Evaluate G at one and minus one. Their average cancels odd powers and counts even outcomes.",
  "Summing the Poisson series gives G(t)=exp(λ(t−1)), so even probability is (1+exp(−2λ))/2.",
  "Differentiate to weight each term by its index. Multiplying by t restores its original parity before selecting the required terms."
 ],
 "2019-1-1": [
  "Let t=tan θ. The line is y=k−t(x−1). Setting y=0 gives X=(1+k/t,0). Setting x=0 gives Y=(0,k+t).",
  "Twice the area is the product of the intercepts, 2k+t+k²/t. The last two terms sum to at least 2k, since (t−k)²/t≥0. Thus A has minimum 2k at t=k.",
  "The sloping side is the horizontal intercept times sec θ, which simplifies to sec θ+k cosec θ. Adding the two legs gives L=1+tan θ+sec θ+k(1+cot θ+cosec θ).",
  "Differentiate with respect to θ. The first varying pair gives (1+sin θ)/cos²θ=1/(1−sin θ). The other pair gives −k/(1−cos θ).",
  "At the minimum these balance. Hence k=(1−cos α)/(1−sin α). The first derivative changes from negative to positive because its first term increases and the negative term becomes less negative.",
  "Let s=sin α and c=cos α. Replace (1+s)/c by c/(1−s) and (1+c)/s by s/(1−c). Substitute for k to get L=1+(1−c+c+s)/(1−s)=2/(1−s)."
 ],
 "2019-1-2": [
  "Divide dy/dt by dx/dt to obtain slope t. The tangent at p is y=px−p³.",
  "Subtract the tangent equations for p and q. Their intersection is (p²+pq+q²,pq(p+q)).",
  "Substitute the parameter relation to get the new locus. Keep restrictions from distinct tangents when sketching."
 ],
 "2019-1-3": [
  "Multiply by 1−sin x. The denominator becomes cos²x.",
  "The primitive of 1/(1+sin x) is tan x−sec x. For the squared version the half-angle variable t=tan(π/4−x/2) is convenient.",
  "Then 1+sin x=2/(1+t²) and dx=−2dt/(1+t²). Integrate −(1+t²)/2 between transformed limits."
 ],
 "2019-1-4": [
  "Square m+n√2. Comparing rational and irrational parts gives m²+2n²=3 and mn=1.",
  "Take m=n=1 for the positive square root. The conjugate has product one with 1+√2 up to sign.",
  "When raising paired surds to powers separate the terms by parity. The conjugate is a quick way to remove irrational terms."
 ],
 "2019-1-5": [
  "Choose one origin and write each midpoint as the average of its endpoints.",
  "Subtract midpoint vectors before calculating lengths. Common positions disappear and half-diagonals remain.",
  "For a square check equal lengths and zero dot product. Use a squared side for its area."
 ],
 "2019-1-6": [
  "Complete the square as (3x−2 cos θ)²+4 sin²θ.",
  "The minimum is 4 sin²θ at x=2 cos θ/3. Since sin θ is positive, dividing by it preserves inequalities.",
  "For the rational expression clear only a positive denominator. A repeated root in the resulting quadratic identifies a limiting value."
 ],
 "2019-1-7": [
  "Squaring the proposed rational sum gives 5+2√6. A rational sum would make √6 rational.",
  "In a reduced fraction for √6 the numerator squared is divisible by both 2 and 3. Each prime then divides the numerator.",
  "Substitution forces a common factor in the denominator. Check the precise prime multiplicities before reusing the proof with different radicands."
 ],
 "2019-1-8": [
  "Keep the integral as the function f. In the first expression use u=2t.",
  "The ratio under the radical becomes (t−1)/(t+1), the lower limit becomes one and du supplies the factor two.",
  "For further changes match the ratio first. Differentiate your final expression with respect to the upper limit to check it."
 ],
 "2019-1-9": [
  "Place the weight at the cuboid’s centre and the resultant floor force somewhere along its base.",
  "Use horizontal and vertical balance to find required friction and normal force. Take moments to locate the floor resultant.",
  "Test whether friction reaches its limit or the resultant reaches the edge first. These are different failure modes."
 ],
 "2019-1-10": [
  "The angle is measured from the vertical, so the horizontal component is u sin α. Time to the target is h tan β/(u sin α).",
  "Insert the time into vertical displacement and replace cosec² α by 1+cot² α. This produces the stated quadratic.",
  "Regard cot β as the unknown in k cot² β−kc cot β+1+c²=0. A nonnegative discriminant gives k≥4 sec² α."
 ],
 "2019-1-11": [
  "List the outcomes HH, HT, TH, TT. The middle two each have probability pq.",
  "Group outcomes by destination and separate any events that restart the decision. A restart contributes its probability times the original unknown.",
  "Solve the resulting linear equation. To establish a uniform bound use p+q=1 and pq≤¼."
 ],
 "2019-2-1": [
  "The tangent has height f(a)+(p−a)f′(a) at x=p. Substitute f=(x−p)g and apply the product rule. The g terms cancel and the height is −(a−p)²g′(a).",
  "As a differs from p, the height vanishes exactly when g′(a)=0. Here g=A(x−q)(x−r), so 2a=q+r. The slope is g(a)=−A(r−q)²/4.",
  "Repeat from the other end. The tangent through r has slope −A(q−p)²/4. Parallel slopes require equal gaps, or p+r=2q.",
  "For the tangent at q subtract its equation from the cubic. The difference has a double root at q. Its quadratic coefficient is unchanged, so the sum of the three roots remains p+q+r.",
  "The third root is therefore p+r−q. There is no other meeting exactly when this equals q, or p+r=2q. That is precisely the condition for parallel tangents."
 ],
 "2019-2-2": [
  "An increasing function and its inverse split a rectangle into complementary areas when measured from their respective axes.",
  "For width a and height f(a), the integral of f plus the inverse integral from zero to f(a) is a f(a).",
  "If a graph is translated first, adjust both the limits and the rectangle. Check the new endpoints with the inverse relation."
 ],
 "2019-2-3": [
  "Move the leading term to the other side and use the triangle inequality to bound its magnitude.",
  "For an assumed large root divide by the leading power. Each lower-degree contribution becomes a decreasing reciprocal power.",
  "Repeat with the coefficients reversed to bound the reciprocal roots. Exclude zero before inverting."
 ],
 "2019-2-4": [
  "Write sin(2u)=2 sin u cos u repeatedly. The intermediate sine factors telescope in the product.",
  "Take a logarithmic derivative of a finite product to turn cosine factors into a sum of tangents.",
  "At the limiting small angle use sin t/t→1. Track the lowest index to keep the correct power of two."
 ],
 "2019-2-5": [
  "A constant sequence starts at a fixed point. Here f(x)−x=(x−1)(x−p).",
  "For period two solve f(f(x))−x=0 and remove those two fixed-point factors.",
  "Check the remaining quadratic’s discriminant and substitute each candidate once. A genuine cycle must move on its first step."
 ],
 "2019-2-6": [
  "Insert y=mx+c into y′=y+x+1. The coefficient of x forces m=−1 and then c=−2.",
  "Subtract this straight-line solution. The difference satisfies z′=z, giving y=Ceˣ−x−2.",
  "For stationary points set the original right side equal to zero. The sign on either side of this line determines the direction of the curves."
 ],
 "2019-2-7": [
  "Use one vertex as the origin. Form three differences from that same point.",
  "Four points are coplanar if their difference vectors are linearly dependent. Equivalently the scalar triple product is zero.",
  "For the tetrahedron form each side by subtraction and compare squared lengths. Equal lengths require positive common length."
 ],
 "2019-2-8": [
  "Start with f(I)=f(I)². If f(I)=0 then multiplicativity makes every value zero.",
  "Otherwise an invertible matrix satisfies f(M)f(M⁻¹)=1. Similar matrices have the same value by cancellation.",
  "Choose a convenient power or factorisation of the target matrix before evaluating. Retain sign possibilities when taking even roots."
 ],
 "2019-2-9": [
  "The squared distance from launch is u²t²−ug sin α t³+g²t⁴/4.",
  "Differentiate and remove the positive factor t. The remaining quadratic is g²t²−3ug sin α t+2u².",
  "Check its minimum inside the flight interval. Its vertex occurs at three quarters of flight time, so use the discriminant to test monotonicity."
 ],
 "2019-2-10": [
  "Draw the ring separately. Its negligible mass means the vector sum of forces on it vanishes.",
  "Use moments about the other support to find the unknown pull. Resolve into components normal and parallel to the contact.",
  "After the break recompute the forces. Sliding starts only if the required friction exceeds μ times the new normal force."
 ],
 "2019-2-11": [
  "Fix the middle integer. The smaller and larger choices now come from disjoint intervals.",
  "Multiply the two counts, then sum over the middle integer. This counts every strictly ordered triple exactly once.",
  "Use the square sum to simplify. Make the denominator count outcomes in the same ordering convention as the numerator."
 ],
 "2019-2-12": [
  "Integrate nxⁿ⁻¹ to obtain F(x)=xⁿ on the unit interval.",
  "Multiplying the density by x and integrating gives μ=n/(n+1). So P(X≤μ)=(n/(n+1))ⁿ.",
  "Take logs for the limit, which is 1/e. Keep the direction of the inequality straight when using an upper bound for e."
 ],
 "2019-3-1": [
  "Start with y′=x−y, giving x=y′+y. Differentiate and substitute x′=−x−ky. We get y″+2y′+(1+k)y=0, with y(0)=0 and y′(0)=1.",
  "At k=1 the characteristic roots are −1±i. The initial conditions give y=e⁻ᵗ sin t and x=e⁻ᵗ cos t. Draw a sine curve between the envelopes ±e⁻ᵗ. In the plane the radius shrinks as the angle increases.",
  "For the first maximum of y solve cos t−sin t=0, giving π/4. Both coordinates are e^(−π/4)/√2. For the first minimum of x solve cos t+sin t=0, giving 3π/4.",
  "The coordinates there are e^(−3π/4)/√2 times (−1,1). Each later turn has smaller radius, so these are global extrema.",
  "For k=0 solve x′=−x first to get x=e⁻ᵗ. Now (eᵗy)′=1, giving y=t e⁻ᵗ. Eliminate t to get y=−x ln x on 0<x≤1. It travels from (1,0) through (1/e,1/e) towards the origin."
 ],
 "2019-3-2": [
  "At zero the product rule for values gives f(0)=f(0)². A nonzero function must have f(0)=1.",
  "Write the difference quotient as f(x) times (f(h)−1)/h. Its limit is kf(x).",
  "Solve f′=kf with f(0)=1 to obtain exp(kx). Remember the identically zero possibility if the hypotheses allow it."
 ],
 "2019-3-3": [
  "For a matrix acting on coordinates, apply the two rows separately. An invariant direction is an eigenvector.",
  "A point unchanged by A satisfies (A−I)v=0. A nonzero solution requires a singular matrix.",
  "Expand the determinant to get (a−1)(d−1)=bc. Distinguish fixed points from a line mapped onto itself."
 ],
 "2019-3-4": [
  "The coefficients are also roots, so apply Vieta with that same list of numbers.",
  "The sum is a₁. Cancel it to get a₂+…+aₙ=0. The product is aₙ.",
  "If aₙ is zero reduce the degree before cancelling. Otherwise the product of the first n−1 coefficients is one."
 ],
 "2019-3-5": [
  "For x/√(x²+p) the derivative is p/(x²+p)^(3/2). For positive p the graph increases towards one.",
  "For y=bx/√(x²+p), choose p so the radical c²−y² simplifies. Keep the positive square root on the stated interval.",
  "After cancellation integrate a reciprocal quadratic. A positive quadratic coefficient suggests arctan, a negative one a log."
 ],
 "2019-3-6": [
  "Group the first four terms as (z−a) times its conjugate. The locus is the circle of centre a and radius r.",
  "Substitute the reciprocal variable and multiply by its squared modulus. The coefficient of the new squared modulus is abs(a)²−r².",
  "This is nonzero by assumption. Divide through and complete the square to recover the image centre and radius."
 ],
 "2019-3-7": [
  "Put Y=y² and solve Y²−b²Y−x²(x²−a²)=0.",
  "Keep only real nonnegative values of Y. Each positive value gives two heights while zero gives one.",
  "Reflect in both axes. At a suspected vertical tangent check the implicit derivative denominator and test singular points separately."
 ],
 "2019-3-8": [
  "Start with the projection of the apex onto the base. Draw the cross-section perpendicular to the relevant edge.",
  "Use dot products of unit directions to express the cosines. Project into the required plane before measuring its angle.",
  "For acute angles a larger cosine means a smaller angle. Establish the sign before taking square roots."
 ],
 "2019-3-9": [
  "The table supplies no horizontal force. Include the hemisphere in the system before applying horizontal momentum conservation.",
  "Express the particle velocity as the hemisphere’s velocity plus the relative tangent velocity.",
  "Use energy for the speed and the radial equation for contact. At separation the normal force is zero."
 ],
 "2019-3-10": [
  "Resolve both velocities along and perpendicular to the line of centres. Only the normal components change.",
  "Equal masses allow you to add and subtract momentum and restitution equations directly.",
  "Express the angle through the ratio of the resulting components. Check both endpoints in addition to derivative zeros."
 ],
 "2019-3-11": [
  "Split the time interval into disjoint pieces. For a Poisson process a duration t at rate λ has no arrivals with probability exp(−λt).",
  "For an ordered event condition on which arrival occurs first. Keep simultaneous or empty cases separate when taking complements.",
  "When selecting one distinguished object, condition on the number of eligible positions before averaging."
 ],
 "2019-3-12": [
  "Each element has two membership choices, giving 2ⁿ distinct subsets.",
  "For one element to respect a nested chain its membership string must consist of zeros followed by ones. There are m+1 possible switch positions out of 2ᵐ strings.",
  "Choices are independent across the n elements, giving ((m+1)/2ᵐ)ⁿ. For three sets this is (½)ⁿ."
 ],
 "2020-2-1": [
  "Write x=1/(1−u). Then x−1=u/(1−u) and dx=du/(1−u)². The denominator contains exactly the same power of 1−u, leaving du/√u. The answer is 2√((x−1)/x)+C.",
  "For part two the gap between the factors is three. Let t=√((x+1)/(x−2)). Differentiating t²=1+3/(x−2) gives 2t dt=−3dx/(x−2)².",
  "The denominator is t(x−2)². Hence the second integral equals −2t/3+C. Check the negative sign by noticing t decreases as x grows.",
  "For the last integral take u=√((x−2)/(3x−2)). Solve for x to obtain 2(1−u²)/(1−3u²). The limits become 0 and 1/√3.",
  "Now dx=8u du/(1−3u²)². Also x−1=(1+u²)/(1−3u²), and the product of the two square roots equals 4u/(1−3u²). Cancel to get 2du/(1+u²).",
  "Evaluate twice the arctangent at the new endpoints. This gives 2(π/6−0)=π/3."
 ],
 "2020-2-2": [
  "Factor the numerator as y(kx−1) and the denominator as x(1−ky).",
  "On a nonzero branch separate to obtain (1/y−k)dy=(k−1/x)dx. Thus ln abs(xy)−k(x+y) is constant.",
  "Substitute each initial point to choose the level. Horizontal tangents require x=1/k and vertical ones require y=1/k unless both vanish."
 ],
 "2020-2-3": [
  "The terms are positive. Compare consecutive terms using their ratio instead of subtracting long products.",
  "A ratio above one means growth. Locate the first index where it falls to one or below.",
  "Translate ratio indices back to term indices. Equality creates a tie, so prove strict inequalities on either side for a unique peak."
 ],
 "2020-2-4": [
  "For three positive lengths it is enough to check the largest is smaller than the other two together.",
  "An alternative is to write a=y+z, b=z+x and c=x+y. The strict triangle inequalities are exactly x,y,z positive.",
  "Substitute these sums into the proposed transformed sides. Check positivity as well as each strict difference."
 ],
 "2020-2-5": [
  "An n-digit number has digit sum at most 9n but its value is at least 10^(n−1). Compare these growth rates first.",
  "Each power of ten is one modulo nine. Thus the number and its digit sum have the same remainder.",
  "Use the size bound to stop the search and the remainder to reject candidates. Verify the original digit equation afterwards."
 ],
 "2020-2-6": [
  "A real matrix can have nonreal eigenvalues only in conjugate pairs. Track what a power does to those eigenvalues.",
  "For a planar rotation powers simply multiply the angle. A power equal to the identity requires a whole number of turns.",
  "Check the scalar rotations I and −I separately. Repeated eigenvalues alone do not guarantee the matrix is scalar."
 ],
 "2020-2-7": [
  "Substitute z=3+it. Then w−1=(1−it)/(1+it). The numerator and denominator have equal modulus.",
  "The image is on the unit circle centred at one. The value w=0 is approached but never reached at finite t.",
  "For the sign test rationalise 2/(z−2). Its real part has the sign of Re(z)−2 away from the pole."
 ],
 "2020-2-8": [
  "Start from f(x)=x(x−a)(x−b)(x−c). Use symmetric sums for the coefficients.",
  "Locate inflection candidates with the quadratic f″. Check a change of sign at each candidate.",
  "If both points also lie on the axis their two inputs are common zeros of f and f″. Use the factor theorem instead of solving separate radical equations."
 ],
 "2020-2-9": [
  "Give both moving points the same clock. Their common gravitational acceleration cancels in the relative displacement.",
  "Match the horizontal positions first. Use that time in the vertical separation to relate the launch components.",
  "For an upward collision test the vertical velocity at the meeting time. A positive height alone is insufficient."
 ],
 "2020-2-10": [
  "The angle at the circumference is half the angle at the centre on the same arc. Use the diameter triangle to express each chord.",
  "Subtract the spring’s natural length to find the extension. Add elastic and gravitational potential energies.",
  "At a turning point the speed vanishes. Check that the corresponding angle lies inside the permitted arc before accepting the energy bound."
 ],
 "2020-2-11": [
  "Let H and T be the chances of an eventual double head win given the latest toss.",
  "First-step conditioning gives H=p+qT and T=pH. Therefore H=p/(1−pq).",
  "Initially the answer is pH+qT=p²(1+q)/(1−pq). For longer runs keep a separate state for each current run length."
 ],
 "2020-2-12": [
  "Denote each face probability by pᵢ. Normalise them before comparing repeated rolls.",
  "The events that all three rolls show a particular face are disjoint. Each has probability pᵢ³ by independence.",
  "Add the cubes. For a uniform check this becomes n times 1/n³, or 1/n²."
 ],
 "2020-3-1": [
  "Expand cos((b−1)x)=cos bx cos x+sin bx sin x. Multiply by cos^(a−1)x and integrate. The first term gives I(a,b).",
  "For the second term use cos^(a−1)x sin x dx=−d(cosᵃx)/a. Integrate by parts. The boundary terms vanish since sin 0=0 and cos(π/2)=0. This leaves b I(a,b)/a.",
  "Thus I(a−1,b−1)=(a+b)I(a,b)/a. Rearrange. In the requested family the gap between the indices remains 2m+1 at every step.",
  "For n=0 integrate cos((2m+1)x) to get (−1)ᵐ/(2m+1). The factorial expression reduces to this because (2m)!/(2m+1)!=1/(2m+1).",
  "From n to n+1 the recurrence multiplies by (n+1)/(2n+2m+3). In the proposed formula the ratio is 2(n+1)(n+m+1)/[(2n+2m+3)(2n+2m+2)]. Cancelling gives exactly the same multiplier.",
  "Therefore I(n,n+2m+1)=(−1)ᵐ 2ⁿ n! (2m)! (n+m)! / [m! (2n+2m+1)!] for all nonnegative n and m."
 ],
 "2020-3-2": [
  "Differentiate implicitly to obtain y′=−cosh x/cosh y. Both hyperbolic cosines are positive, so the curve always falls.",
  "Interchanging x and y leaves the equation unchanged. The crossing with y=x occurs where sinh x=k and has slope −1.",
  "For large positive x the two hyperbolic sines almost cancel. The line y=−x describes the limiting direction. Use symmetry at the other end."
 ],
 "2020-3-3": [
  "Represent a directed side by b−a. Multiplication by exp(±iπ/3) rotates it by a sixth of a turn without changing length.",
  "Translate back by adding a. Choose the sign consistently with the required side of each construction.",
  "Compare the final directed edges by a complex ratio. A rotation by 60° with unit modulus proves an equilateral triangle."
 ],
 "2020-3-4": [
  "The component of r along a unit normal n is (r·n)n. Remove it to project onto the plane.",
  "In matrix notation M=I−nnᵀ. Test M on the normal and on a vector in the plane before multiplying matrices.",
  "For NM apply M first. Follow a basis adapted to the two planes to identify the image and any collapsed direction."
 ],
 "2020-3-5": [
  "Multiply the proposed finite sum by x−y. The inner terms cancel and leave xⁿ−yⁿ.",
  "Use this finite identity inside the integral. There is no need to exchange an infinite sum and an integral yet.",
  "Isolate the remainder containing the high power. Bound its integral by a quantity tending to zero before taking the limit."
 ],
 "2020-3-6": [
  "Check the square root first. On the given interval cos 2x is nonnegative, and the expression is even.",
  "Differentiate away from the endpoints. At a vanishing square root investigate the limiting slope separately.",
  "For polar area square the radial expression before integrating. In the mixed term try u=sin θ to absorb cos θ."
 ],
 "2020-3-7": [
  "Differentiate y′+gy=u to obtain y″+gy′+g′y=u′.",
  "Replace u′ by h−fu and u by y′+gy. The combined equation has coefficients f+g and g′+fg.",
  "Recover the initial value of u from the supplied y and y′. Solve for u first, then solve the linear equation for y."
 ],
 "2020-3-8": [
  "For a neighbouring pair (a,b), the next generation contains (a,a+b) and (a+b,b).",
  "The greatest common divisor is preserved because subtracting the smaller number recovers the parent.",
  "For a coprime target pair repeatedly subtract the smaller entry. The sum decreases until (1,1), and the larger entry determines the unique previous step."
 ],
 "2020-3-9": [
  "The horizontal components of the two reactions have equal size H. On smooth slopes the corresponding upward components are H cot α and H cot β.",
  "Take moments about the midpoint. The weight drops out and the horizontal forces give a couple. After dividing by H times half the horizontal span, cot β − cot α = 2 tan θ.",
  "As P slips down, Q would move up its slope. Friction acts downhill at Q. Replace cot β by (cos β − μ sin β)/(sin β + μ cos β) in the moment equation for φ. Subtract and use sin 2β = 2 sin β cos β."
 ],
 "2020-3-10": [
  "For downward extension u, gravity pulls down and the spring pulls up. Hence u″ = g − kgu/a. Subtract the equilibrium extension a/k to see simple harmonic motion with Ω² = kg/a.",
  "On the platform the extension is h−x−a and the upward acceleration is ω²(b−x). Rearrange Newton’s law to get R/m = g + Ω²(a+x−h) + ω²(b−x).",
  "Contact requires R ≥ 0. This is linear in x, so test x=0 if Ω>ω and x=2b otherwise. Both give h ≤ a(1+1/k) + b(1−abs(1−ω²/Ω²)), at most a(1+1/k)+b."
 ],
 "2020-3-11": [
  "A uniform expectation is the area under the function divided by b−a.",
  "Compare that area with a chord or tangent. Determine the direction from the second derivative before integrating.",
  "For the shifted reciprocal the integral is ln((b−c)/(a−c)). Check that the shift leaves the full interval on one side of the pole."
 ],
 "2020-3-12": [
  "A first head on trial j has probability q^(j−1)p. Write the corresponding law for the other waiting time using its specified target.",
  "Because the two experiments are separate, multiply the probabilities for each admissible pair of waiting times.",
  "For transformed variables check the joint support first. An impossible combination with positive marginal probabilities disproves independence."
 ],
 "2021-2-1": [
  "Add the formulas for cos(3a+a) and cos(3a−a). The sine products cancel and twice the required cosine product remains. Subtracting the corresponding sine formulas gives 2sin a cos 3a=sin 4a−sin 2a.",
  "Apply the first identity twice. The left side becomes cos 6x+cos 2x+1+cos 4x. Cancel the 1, then combine the outer two cosines. We get cos 4x(2cos 2x+1)=0.",
  "The first factor gives x=π/8,3π/8,5π/8,7π/8. The other gives π/3 and 2π/3. Both routes matter, so avoid dividing by a cosine.",
  "For the tangent equation first require cos x, cos 2x, cos 3x and cos 4x all nonzero. Clear these denominators. Replace 2cos 2x cos 4x by cos 2x+cos 6x and 2sin 2x sin 4x by cos 2x−cos 6x.",
  "Collect coefficients of cos 6x and cos 2x. The result is sin 4x cos 6x−sin 2x cos 2x=0. Use the double angle identity to get sin 4x(cos 6x−½)=0.",
  "From sin 4x=0 only 0 and π survive the denominator check. From cos 6x=½ take 6x=2jπ±π/3. In the interval these give π/18 times 1, 5, 7, 11, 13 and 17. All six are valid."
 ],
 "2021-2-2": [
  "Square a+b=p. Subtract q to get 2ab=p²−q.",
  "The identity a³+b³=(a+b)³−3ab(a+b) gives 2r=3pq−p³.",
  "For the converse choose the roots of t²−pt+(p²−q)/2. Complex roots are allowed, so a negative discriminant is not an obstruction."
 ],
 "2021-2-3": [
  "Write x=X+u, y=Y+v and z=Z+w with integer capitals and fractional parts in [0,1).",
  "Group the integer and fractional contributions in each equation. The fractional bounds leave only finitely many possible integer carries.",
  "Solve the linear system for each carry. Reject a fractional part equal to one and substitute survivors into the original equations."
 ],
 "2021-2-4": [
  "Differentiate xeˣ to get (1+x)eˣ. Its minimum is −1/e at −1.",
  "A horizontal line strictly between −1/e and zero meets two branches. State which branch is inverted before using the inverse function.",
  "For an unfamiliar equation collect the unknown into t exp(t). After applying the inverse undo the change of variable."
 ],
 "2021-2-5": [
  "Set y=(x−a)u. On differentiating the term (x−a)u cancels across the equation.",
  "This leaves u′=−x/(x−a)². Split x into x−a and a to obtain u=−ln abs(x−a)+a/(x−a)+C.",
  "Hence y=a+(x−a)(C−ln abs(x−a)). Work on one side of a and solve y′=0 there."
 ],
 "2021-2-6": [
  "Draw the shortest allowable straight segments from each endpoint towards the inner circle.",
  "At a limiting contact the segment is tangent. Its length follows from a right triangle with the inner radius.",
  "Add the arc between contact points using radians. Compare routes using total lengths, including any straight approach pieces."
 ],
 "2021-2-7": [
  "Apply the rotation to the coordinate basis. The resulting unit vectors are the columns of R.",
  "Multiply the matrices in the stated order and use compound-angle identities to simplify the columns.",
  "To find an axis solve Sv=v. A nonzero direction unchanged by the rotation spans its axis."
 ],
 "2021-2-8": [
  "Differentiate the product twice, keeping common powers factored. Track which powers vanish at both endpoints.",
  "Integrate by parts to transfer derivatives to the simpler factor. Evaluate the boundary terms before dropping them.",
  "For the limit factor out the dominant power. Use n ln(1+1/n) tending to one to recognise e."
 ],
 "2021-2-9": [
  "Separate the string at P. Each smooth pulley preserves tension across its own segment, but the point mass allows a change at P.",
  "Resolve the two tensions horizontally and vertically at P. The hanging masses determine the end tensions at equilibrium.",
  "Divide the component equations to eliminate g. Express the angles through the corresponding right triangles to recover the distance ratio."
 ],
 "2021-2-10": [
  "Use velocity relative to the train. Subtract its westward velocity from the moving object’s ground velocity.",
  "The vertical acceleration remains −g. Solve for time using the vertical displacement before imposing the horizontal clearance.",
  "A maximum allowed speed occurs at a limiting clearance. Verify that the time used lies within the actual crossing."
 ],
 "2021-2-11": [
  "Condition on the first passenger’s seat. Choosing the assigned seat and displacing someone produce different smaller problems.",
  "Until a displaced passenger arrives the other passengers can sit normally. Relabel the unresolved seats to shorten the recurrence.",
  "Check n=2 by enumerating both first choices. This catches a missing stopping case."
 ],
 "2021-2-12": [
  "Represent a round by the possible next states. Include a repeat state if a round can leave the outcome undecided.",
  "Write the probability of reaching each endpoint by conditioning on the first transition. Endpoint probabilities are zero and one for the chosen event.",
  "Check the symmetric case p=½ directly when an algebraic formula divides by 1−2p."
 ],
 "2021-3-1": [
  "Write c=cos φ and s=sin φ. At the specified point the derivatives are 12c²s and 12c³. The tangent slope is c/s, so the normal slope is −s/c.",
  "The normal has form x/c+y/s=constant. Substitute (−4c³,12s−4s³) to get −4c²+12−4s²=8. Now (8c³,8s³) satisfies this line and its two cube roots squared add to four.",
  "Implicit differentiation of the second curve gives slope −(y/x)^(1/3). At the proposed contact this is −s/c, precisely the slope of our normal. Equal value and equal slope prove tangency.",
  "For part two differentiation cancels a pair in each coordinate, leaving t cos t and t sin t. The tangent direction at φ is (c,s), so the normal line has equation cx+sy=constant.",
  "Insert the coordinates. The two terms involving φ cancel and c²+s²=1 remains. This is a unit normal vector, so the line has distance one from the origin. It touches x²+y²=1 at (c,s)."
 ],
 "2021-3-2": [
  "Clear the cyclic denominators and check they are nonzero. In particular a/x+b/y+c/z telescopes to zero when the quotients exist.",
  "Collect cyclic products before expanding the target. A common denominator preserves the pattern.",
  "For an inequality check the denominator sign and the equality cases. A cyclic rearrangement alone does not justify a strict sign."
 ],
 "2021-3-3": [
  "Let u=sec x+tan x. Its reciprocal is sec x−tan x and its derivative is u sec x.",
  "Add the powers uⁿ and u^(n−2). Their sum is 2u^(n−1)sec x, which integrates immediately for n>1.",
  "Evaluate at the two endpoints and rearrange for a reduction formula. Use positivity before turning the equality into bounds."
 ],
 "2021-3-4": [
  "Decompose a vector into its component along n and its part in the plane. The two are perpendicular.",
  "Track the effect of the map on these two components separately. A reflection across the plane reverses just the normal component.",
  "Expand dot products after the transformation. Use cos(α−β)=cos α cos β+sin α sin β to recognise the equality condition."
 ],
 "2021-3-5": [
  "Use cos 2θ=2 cos²θ−1. The intersection equation becomes 2u²−2u+1−a=0 for u=cos θ.",
  "A double root occurs at u=½ when a=½. But the derivative with respect to θ also vanishes when sin θ=0.",
  "Test u=1 and −1 to get a=1 and a=5. Check the shared radii are positive and the tangents agree."
 ],
 "2021-3-6": [
  "Differentiate the inverse tangent using the chain rule. The common factor 1+tan²α cancels to leave 1/(1+x²).",
  "Thus the function differs from arctan x by a constant on each side of x=tan α.",
  "Determine the constants separately from the one-sided limits. The principal inverse tangent jumps when its input passes through infinity."
 ],
 "2021-3-7": [
  "Factor exp(i(θ+φ)/2) out of the sum and difference. The remaining terms are twice a cosine and twice i times a sine.",
  "Their ratio is −i cot((θ−φ)/2), purely imaginary whenever the denominator is nonzero.",
  "For the mapping reverse the fraction algebraically and check which point is excluded by division."
 ],
 "2021-3-8": [
  "For x>2 subtract the fixed point two. The new error is (x−2)(x+2), more than four times the previous error.",
  "Inside [−2,2] put x=2 cos θ. The next value is 2 cos 2θ. Boundedness alone does not imply convergence.",
  "A finite limit solves L=L²−2. Both candidate fixed points repel nearby nonfixed terms, so convergence requires eventually hitting a fixed point."
 ],
 "2021-3-9": [
  "At each smooth side choose axes normal and parallel to the side. The parallel component is unchanged.",
  "Reverse the normal component and multiply its magnitude by e. Rotate axes by the known triangle angle before the next impact.",
  "For a repeated path compare directions after one circuit. Check whether energy loss permits the stated return condition."
 ],
 "2021-3-10": [
  "Write the position relative to the moving constraint. Differentiate the length relation before trying to find tension.",
  "Project acceleration onto the direction of the string. Tension supplies the inward component.",
  "For a remaining length √(b²−2aut) the inward term is speed squared divided by this length. Restrict time so the length stays positive."
 ],
 "2021-3-11": [
  "For integer j≥0 the event Y=j means j≤X<j+1. Its probability is exp(−λj)(1−exp(−λ)).",
  "For 0≤z<1 the joint event Y=j and Z≤z restricts X to [j,j+z]. Its probability is exp(−λj)(1−exp(−λz)).",
  "Divide by the probability of Y=j. The resulting conditional distribution of Z does not depend on j, proving independence."
 ],
 "2021-3-12": [
  "Write the team total as a sum of individual contributions. Use indicators for whether each contribution counts.",
  "Expectation adds directly. For variance calculate one diagonal term and one distinct-player covariance before counting pairs.",
  "Use Var(total)=n Var(first)+n(n−1) Cov(first,second). Do not assume independence merely because the original rolls were independent."
 ],
 "2022-2-1": [
  "Look for a product whose derivative produces the two terms. The derivative of √(1+x³) has a denominator of twice that square root. Multiplying by 2x gives the missing numerator. The integral is 2x√(1+x³)+C.",
  "For the second split the integrand into sin x/x and 2sin x/x³. Differentiate −sin x/x². That gives the second piece but also −cos x/x². The derivative of −cos x/x supplies the cancellation. Answer −sin x/x²−cos x/x+C.",
  "Differentiate eˣ/x. We get eˣ(x−1)/x². On the negative side the graph falls from zero to minus infinity. On the positive side it falls from infinity to a minimum (1,e), then increases without bound.",
  "The difference of the two integrands is exactly that derivative. So equal areas require equal endpoint heights. Set e^(2a)/(2a)=eᵃ/a. Cancelling gives eᵃ=2 and a=ln 2.",
  "An interval containing zero is impossible because the second integral diverges there. On negative integers the curve strictly decreases. On positive integers it strictly increases from 1 onwards. No two distinct allowed integers give equal heights."
 ],
 "2022-2-2": [
  "Subtract neighbouring polynomial terms. If the leading term is cnᵈ the first difference starts with cd n^(d−1).",
  "After d differences only the constant c times d factorial remains. One more difference vanishes.",
  "Recover coefficients in descending degree and use the initial values for the remaining constants. Substitute into the recurrence to verify."
 ],
 "2022-2-3": [
  "Let F(x) be the sum of Fₙxⁿ starting at zero. Multiplication by x and x² shifts the coefficients into the Fibonacci recurrence.",
  "Subtract to obtain (1−x−x²)F(x)=x. Only the initial term survives.",
  "At x=1/100 the sum is 100/9899. For the displayed decimal check the starting index and any extra shift. Carries matter once terms exceed two digits."
 ],
 "2022-2-4": [
  "The signs change at zero and five. Work through those intervals before combining absolute values.",
  "For x<0 the formula is −4. For 0≤x≤5 it is 2x−4. Beyond five it is 6.",
  "For the reverse task each change of slope is twice the coefficient of an absolute value at that corner. Fix the vertical offset last."
 ],
 "2022-2-5": [
  "Subtract the weighted sum from a(x+y+z). The difference is (a−b)y+(a−c)z, nonnegative.",
  "For an interior point split the triangle into three smaller triangles with bases a,b,c. Their perpendicular heights give ax+by+cz=2Δ.",
  "Combine to obtain x+y+z≥2Δ/a. Check whether the equality point lies inside the permitted region or on its boundary."
 ],
 "2022-2-6": [
  "Complete the square to get (x−a)²+y²=a². Every circle in this family passes through the origin.",
  "Implicit differentiation gives slope (a−x)/y. Replace a by (x²+y²)/(2x) to remove the parameter.",
  "For perpendicular curves use the negative reciprocal slope. Handle horizontal or vertical tangents by their direction vectors."
 ],
 "2022-2-7": [
  "The polynomial has symmetric coefficients. Divide by z³ and group zʲ+z⁻ʲ.",
  "On the unit circle these pairs become twice cos(jθ), giving n cos 3θ+cos 2θ=0.",
  "Set u=cos θ. Count roots of n(4u³−3u)+2u²−1 on [−1,1]. Only positive u give positive real part. Pair conjugate angles carefully."
 ],
 "2022-2-8": [
  "Multiply M by itself. For any two by two matrix M²=(a+d)M−(ad−bc)I.",
  "Every higher power therefore has the form uM+vI. Multiplication by M gives a two-term update for the coefficients.",
  "Since a≠d, comparing diagonal entries separates the coefficient of M from the identity term. Test exceptional zero coefficients directly."
 ],
 "2022-2-9": [
  "Draw one force for each contact and put the weight at the centre of the prism concerned.",
  "Take moments about a corner to remove the unknown contact forces there. Resolve the remaining reaction into normal and tangential directions.",
  "Compare required friction with μ times the normal force. Check whether equality would put the system at a forbidden limiting position."
 ],
 "2022-2-10": [
  "In the ideal projectile model eliminate time using the horizontal component. The height is quadratic in horizontal distance.",
  "For a given point the trajectory is a quadratic in the launch slope. Its discriminant determines the boundary of the reachable region.",
  "For a length along a line substitute its geometric endpoint coordinates into that boundary. Compare stationary values with the allowable endpoints."
 ],
 "2022-2-11": [
  "Each tested item is independent at a fixed infection probability. The probability all T tested items are clear is (1−p)ᵀ.",
  "Separate the certain testing cost from the loss on branches where the infection is missed. Weight the branches by their probabilities.",
  "For integer T compare the expected loss at T+1 with that at T. Check both boundary choices before choosing the minimum."
 ],
 "2022-2-12": [
  "Normalise by integrating xⁿ−x^(n+1). This gives k=(n+1)(n+2).",
  "The derivative inside the interval has the sign of n−(n+1)x. The mode is n/(n+1).",
  "Integrate to obtain F(x)=x^(n+1)[n+2−(n+1)x]. Substitute the mode and compare with ½ to locate the median."
 ],
 "2022-3-1": [
  "Substitute (ct,c/t) into the circle. Multiply by t² and expand to obtain c²t⁴−2act³+(a²+b²−r²)t²−2bct+c²=0. Zero is never a root.",
  "After dividing by c², the root sum is 2a/c and the pairwise product sum is (a²+b²−r²)/c². Square the first and subtract twice the second. Thus Σtᵢ²=2(a²−b²+r²)/c².",
  "For reciprocals, reverse the coefficients. This swaps a and b, so Σ1/tᵢ²=2(b²−a²+r²)/c². Add and multiply by c². Each summand is now OPᵢ², and the total is 4r².",
  "At two distinct contacts the root list is u,u,v,v. Its product is one, hence uv=±1. The root sum gives a=c(u+v). The reciprocal sum gives b=c(u+v)/(uv).",
  "Therefore b=a or b=−a. This works even if u+v=0 because we divided only by the nonzero product."
 ],
 "2022-3-2": [
  "Assume a nonzero integer solution with the smallest possible sum of absolute values.",
  "Squares are zero or one modulo four. Since the right side is divisible by four, all three entries must be even.",
  "After dividing by four the coefficient on the product doubles. For the 4abc case repeat the parity test with this new multiple of four. Unlimited divisibility by two contradicts nonzero integers."
 ],
 "2022-3-3": [
  "At a stationary point set the partial derivative with respect to x to zero. For the cubic this gives 2bxy+c=0, so y=−c/(2bx).",
  "Substitute into the curve and clear denominators to obtain 4cb³x⁴−8b³x³−ac³=0. Its derivative is 8b³x²(2cx−3).",
  "For the simultaneous equations also use 3ay²+bx²=0. Then bx²y=−3ay³ and cx=6ay³. Hence ay³=¼ and x=3/(2c).",
  "Now y=−c²/(3b). Substituting into ay³=¼ gives 4ac⁶+27b³=0 as required."
 ],
 "2022-3-4": [
  "Recognise nested square roots by using the positive half-angle formula 2 cos(t/2)=√(2+2 cos t).",
  "Write each factor with a halved angle. Use sin t=2 sin(t/2)cos(t/2) repeatedly to telescope the finite product.",
  "Do not replace a small sine by its argument until taking the limit. The ratio sin u/u tends to one."
 ],
 "2022-3-5": [
  "Pair the integrand at x with its value at −x. The two fractions with exponential denominators sum to one.",
  "On a symmetric interval the required integral is half the integral of that sum, giving a.",
  "For the final integrand cos x is even and (eˣ+e⁻ˣ)/cosh x=2. Pairing leaves the integral of cos x, equal to two."
 ],
 "2022-3-6": [
  "The addition formula gives cos(θ+α)−cos θ approximately −α sin θ. The corresponding sine change is α cos θ.",
  "For rolling without slipping the arc length turned equals the distance travelled along the contact surface.",
  "Write the point position as centre position plus rotating radius. Differentiate both contributions. Parallelism with OP means the planar determinant of position and velocity is zero."
 ],
 "2022-3-7": [
  "The cross product n×r removes the component parallel to n and turns the perpendicular component through a right angle.",
  "Apply the map twice. The triple product gives n(n·r)−r, the negative of the perpendicular projection.",
  "On the perpendicular plane the inverse rotation is the negative of the original map. In full space the lost parallel component cannot be recovered without extra data."
 ],
 "2022-3-8": [
  "Expand (cos θ+i sin θ)ⁿ. Equate real parts and replace each even power of sine by a power of 1−cos²θ.",
  "For integer coefficients it helps to work with twice the cosine. The recurrence for twice cos(nθ) has integer coefficients and a monic leading term.",
  "If the angle is a rational multiple of π, some multiple is a full turn. A rational root of the corresponding monic integer polynomial must be integral."
 ],
 "2022-3-9": [
  "Write momentum and restitution along the line of motion. Label velocities by collision number to keep signs consistent.",
  "For a wall impact reverse the normal velocity and multiply its magnitude by e. Propagate positions with these new velocities.",
  "Use the given meeting distance to equate the two travel times. Discard roots outside the physical interval from zero to one."
 ],
 "2022-3-10": [
  "Measure the displacement of each mass from equilibrium. Extension of the connecting spring depends on the difference of the two displacements.",
  "Apply Hooke’s law to each mass. The common spring contributes equal and opposite forces.",
  "Try both coordinates proportional to the same sinusoid. A nonzero amplitude requires the coefficient determinant to vanish. Round only the final frequencies."
 ],
 "2022-3-11": [
  "By symmetry double the contribution below the mean. For 2n trials the central outcome contributes zero.",
  "Rewrite r C(N,r) as N C(N−1,r−1). The two shifted half sums cancel except for a central coefficient.",
  "For even N the deviation is n C(2n,n)/4ⁿ. For 2n+1 it is (2n+1)C(2n,n)/(2·4ⁿ). Check N=1 directly."
 ],
 "2022-3-12": [
  "For a central angle θ between zero and 2π the chord length is 2a sin(θ/2). The sine is nonnegative on this interval.",
  "Integrate over one full turn and divide by 2π. The mean chord length is 4a/π.",
  "For a perimeter add expected side lengths separately. Independence of the side lengths is unnecessary. Check each endpoint distribution before using the chord formula again."
 ]
};