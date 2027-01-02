const PIP={
 "2015-1-1": [
  "Look at the ends first. As x tends to minus infinity, the exponential wins and the curve approaches zero from above. The roots are ½ and 2.",
  "Use the product rule. The derivative is eˣ(2x−3)(x+1). The sign changes from positive to negative at −1 and back to positive at 3/2.",
  "Call the peak H = 9/e and the trough L = −e^(3/2). Slide a horizontal line upwards. Below L there are no hits. At L there is one. From L up to and including zero there are two, excluding L.",
  "For 0 < k < H there are three hits. At H there are two. Above H there is one. Zero is special because the left tail approaches the axis without touching it.",
  "For part two replace the input by x². Keep only the right half of the first graph, move each input t to ±√t and reflect. The origin is now a local maximum of height 2."
 ],
 "2015-1-2": [
  "Start with 15° = 45° − 30°. Expand the difference of angles to get cos 15° = (√6+√2)/4 and sin 15° = (√6−√2)/4.",
  "The triple angle formula says 4 cos³ t − 3 cos t = cos 3t. Adding 120° to t makes one full turn in 3t. That gives three candidate roots.",
  "Expand cos(α ± 120°) to get −cos α/2 ∓ √3 sin α/2. Repeated values are counted with multiplicity.",
  "Set y = 2 cos t. The cubic becomes 2 cos 3t = √2. Use t = 15°, 135°, 255°. The answers are (√6+√2)/2, −√2 and (√2−√6)/2. Their sum is zero."
 ],
 "2015-1-3": [
  "Draw the guard’s two limiting sight lines through the nearest corners of the building. Compare hidden lengths, because the total perimeter is the same.",
  "From a corner each far wall loses b − b(b−a)/(b+a). The total hidden length is 4ab/(b+a).",
  "From a midpoint the projected shadow on the far wall has width 2ab/(b−a). For b ≥ 3a this fits, and comparison favours the midpoint when the inequality is strict.",
  "For b < 3a the shadow reaches the side walls first. The hidden length is b + 2[b − b(b−a)/(2a)]. Subtract 4ab/(b+a) to get b²(3a−b)/[a(b+a)]. Choose a corner. At equality the positions tie."
 ],
 "2015-1-4": [
  "The tangent gradient at the midpoint is x/2. Name the angle of the rod θ. Then x = 2 tan θ and y = tan² θ.",
  "Travel backwards a distance b along the unit direction (cos θ, sin θ). This gives the endpoint (2 tan θ − b cos θ, tan² θ − b sin θ).",
  "At contact put t = tan α. The tangent through (2t,t²) has equation y = tx − t². Its intercept is −t².",
  "Subtract the tangent from the parabola. The gap is (x−2t)²/4. Integrate from 0 to 2t to get 2t³/3."
 ],
 "2015-1-5": [
  "In the first integral put u = t−1. The limits become zero and two. For x positive the answer is 2ˣ/x.",
  "Its derivative has the sign of x ln 2 − 1. Mark the minimum at (1/ln 2, e ln 2). Both ends rise without bound.",
  "In the second integral integrate with respect to t, holding x fixed. For x ≠ 0 the result is (abs(1+x) − abs(1−x))/x.",
  "The square roots require absolute values. Between −1 and 1 the height is 2, including zero by direct integration. Outside use 2 divided by the absolute value of x. The graph is even."
 ],
 "2015-1-6": [
  "Call a quarter turn clockwise R. If A has vector a and A′ has vector c, the other two vertices have vectors Ra and Rc.",
  "Subtract neighbouring midpoint vectors. The first two sides are (c−a)/2 and R(c−a)/2. They are perpendicular and have the same length.",
  "The remaining sides are their negatives. This proves a square. Its area is the squared distance AA′ divided by four.",
  "The lengths OA and OA′ are fixed. The distance AA′ is greatest on opposite rays. Since OB is perpendicular to OA, angle BOA′ is 90°."
 ],
 "2015-1-7": [
  "The interval is closed, so test both endpoints as well as stationary points. Differentiate to obtain 6x(a−3x).",
  "The values at −1/3, 0 and 1 are a/3+2/9, 0 and 3a−6. The interior peak at a/3 gives a³/9 only when a≤3.",
  "Compare the peak to the left endpoint. Nine times their difference is a³−3a−2 = (a−2)(a+1)². This changes sign at 2.",
  "Up to a=2 use a/3+2/9. Between 2 and 3 use a³/9. After 3 the peak has left the interval and the maximum is 3a−6. Both joins agree."
 ],
 "2015-1-8": [
  "Pair the first and last integers. Each pair sums to n+1, giving n(n+1)/2 even when a middle term is left over.",
  "Modulo N, the powers of N−m and m cancel because the exponent is odd. Pair the terms of S around n/2. The last term nᵏ is already divisible by n.",
  "For odd n this gives divisibility by n. For even n the unpaired middle contributes (n/2)ᵏ so divisibility by n/2 survives.",
  "Pair again with N=n+1. This supplies n+1 for even n and (n+1)/2 for odd n. The two divisors are coprime, so their product divides S."
 ],
 "2015-1-9": [
  "The time of arrival includes the release time. For this idealised projectile model write T(t)=t+2u sin α/g.",
  "Since α decreases at rate λ, T′=1−cos α/k. The cosine increases over this interval, so a stationary point is a maximum.",
  "When k lies between ½ and √3/2, use cos α=k in the range u² sin(2α)/g to get 2ku²√(1−k²)/g.",
  "If k<½ the derivative is negative throughout. The first trajectory arrives last. At α=π/3 the range is √3 u²/(2g)."
 ],
 "2015-1-10": [
  "Think about the rain relative to the bus. The roof sees vertical speed v sin θ. A vertical face sees the magnitude of v cos θ−u.",
  "Multiply by the corresponding lengths a and h. For a fixed trip divide the resulting rate by u. Below v cos θ the total always decreases with speed.",
  "Above that speed the expression is h + v(a sin θ−h cos θ)/u. If the coefficient is positive choose w. If negative match the horizontal rain speed when possible.",
  "At equality all feasible speeds at least v cos θ tie. If the cap is below that threshold use w. On return the horizontal speeds add, so choose w."
 ],
 "2015-1-11": [
  "Take moments about each centre. Weight and normal forces pass through it. The two remaining forces have the same lever arm, so F₁ = F₂ = F.",
  "Resolve the pair down the plane. The two friction forces balance the total downhill weight, so 2F=(W₁+W₂) sin α.",
  "The contact normal is W₁ sin α−F = (W₁−W₂) sin α/2. Apply F≤μ times this normal to get μ≥(W₁+W₂)/(W₁−W₂).",
  "For the upper cylinder the plane normal is W₁ cos α−F. Insert it into F≤μ₁(W₁ cos α−F), collect F and divide by cos α to obtain the stated bound."
 ],
 "2015-1-12": [
  "Fix the arrival count n. Each person independently needs surgery with probability ¼. The conditional probability is C(n,r)(¼)ʳ(¾)^(n−r).",
  "Multiply by the Poisson probability e⁻⁸8ⁿ/n! and sum from n=r. With j=n−r, factor out e⁻⁸2ʳ/r!.",
  "The remaining series is Σ6ʲ/j! = e⁶. This leaves e⁻²2ʳ/r!, a Poisson law of mean 2.",
  "The two daily counts are independent with equal rates. Given a total of 12, the Monday count is binomial with 12 trials and chance ½. Thus C(12,8)/4096 = 495/4096."
 ],
 "2015-1-13": [
  "For the first six on throw n, require n−1 misses then a six. This gives (5/6)^(n−1)/6.",
  "Ignore all throws except five and six. Either can appear first with probability ½. Exactly one five before six requires five then six in this reduced sequence, giving ¼.",
  "To see both four and five before six, the six must be last among their three first appearances. By symmetry this has probability ⅓.",
  "For exactly one of each, keep only four, five and six. Two orders work, each with probability 1/27. Inclusion and exclusion gives ¼ + ¼ − 2/27 = 23/54."
 ],
 "2015-2-1": [
  "Differentiate the gap x−ln(1+x). Its derivative x/(1+x) is positive on the right of zero and the gap starts at zero.",
  "For the other direction differentiate x+ln(1−x) on 0<x<1. Its derivative is negative.",
  "Apply the bounds to finite sums first. Adjacent logarithms cancel when you write each ratio as a difference of logs. Take the limit last."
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
  "Subtract Iₙ₊₁ from Iₙ to leave u²/(1+u²)^(n+1). The derivative of (1+u²)^(−n) supplies one factor of u.",
  "Integrate by parts. The boundary contribution vanishes, so Iₙ₊₁=(2n−1)Iₙ/(2n), starting at π/2.",
  "For the quartic divide by x² and recognise (x−1/x)²+1. Pair the original integral with its reciprocal substitution to produce the Jacobian."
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
  "Divide x^(2n+1)+1 by x+1. The quotient has alternating coefficients starting and ending with one.",
  "For n=1,2,3 expand the other expression and compare coefficients. To disprove n=4 one input suffices.",
  "At x=1 the quotient is 1, but 256−9 times 27 is 13. This rules out extending the pattern."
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
  "Eliminate the first parameter by squaring y. You get y²=x³ with x nonnegative.",
  "Track the sign of t to distinguish the two branches. Use dy/dx=3t/2 away from zero and take the limiting slope at the cusp.",
  "Solve for intersections in the original parameters. Check any candidates introduced by squaring."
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
  "Complete the square as (x+a)²+b−a². Shift and scale by √(b−a²).",
  "The remaining integral is over (1+u²)^(−n). Put u=tan θ to obtain an even power of cosine.",
  "Reduce by parts starting from the integral of one across an interval of length π. The product of odd over even factors gives the central binomial coefficient."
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
  "Differentiate x sin x + cos x. The sine terms cancel and leave x cos x, exactly the factor to look for.",
  "For the other denominator differentiate x−sin x cos x. This gives 2 sin²x.",
  "If one factor is missing, differentiate a quotient involving the proposed denominator. Compare the numerator before expanding anything else."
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
  "Integrate by parts with arctan x differentiated and xⁿ integrated. The upper endpoint supplies π/[4(n+1)].",
  "In the remaining integral replace x² by (1+x²)−1. This lowers the power by two.",
  "Keep even and odd recurrences separate. Their starting values come from integrating 1/(1+x²) and x/(1+x²)."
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
  "Write each reciprocal binomial coefficient as a factorial fraction. Taking the difference over a common denominator exposes the factor r/(r+1).",
  "The resulting series telescopes. From n=1 the first uncancelled reciprocal is one and the far endpoint tends to zero.",
  "The sum is (r+1)/r. At r=2 subtract the n=1 term to get ½. Use the same cancellation on both bounding sums."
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
  "Factor the difference as x(b−x−a)(b−x+a). The nonzero intersections have inputs b−a and b+a. Multiply each by a² for its height.",
  "Differentiate the cubic to get (b−x)(b−3x). The slope at P is a(3a−2b).",
  "Write the tangent in point-slope form. When comparing areas split at P and Q since the sign changes there."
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
  "The constant term rules out zero. Divide by x² and set u=x+1/x.",
  "The new quadratic is u²+au+b−2=0. Each u gives x²−ux+1=0. Real solutions require the absolute value of u to be at least two.",
  "For three distinct roots one u must be an endpoint ±2 and the other strictly outside. One distinct root gives (x−1)⁴ or (x+1)⁴."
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
  "Keep zero excluded throughout. Rewrite each expression as a sum of powers of β before differentiating.",
  "Multiply the derivative by β³ to find stationary candidates. Check signs on either side of zero separately.",
  "Mark the behaviour near the pole and the sloping asymptote at infinity. Only retain intersections in the permitted parameter range."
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
  "Write the line as y=k−(x−1)tan θ. Its intercepts are 1+k cot θ and k+tan θ.",
  "The intercept length is the horizontal intercept divided by cos θ. This gives L=sec θ+k cosec θ.",
  "Set the derivative equal to zero to get tan³ θ=k. Since both endpoint limits diverge this is a minimum."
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
  "By the product rule f′(p)=g(p), since the term containing x−p vanishes.",
  "The tangent is y=(x−p)g(p). Subtract it from the curve to get (x−p)(g(x)−g(p)).",
  "The known contact accounts for at least two factors of x−p. Check the remaining factor for additional real roots."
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
  "From y′=x−y get x=y′+y. Substitute into the first equation to obtain y″+2y′+(1+k)y=0.",
  "Start with y(0)=0 and y′(0)=1. At k=1 this gives y=e⁻ᵗ sin t and x=e⁻ᵗ cos t.",
  "The radius is e⁻ᵗ and the angle is t. For other k classify the roots of (r+1)²=−k before sketching."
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
  "The substitution x=1/(1−u) moves x=1 to u=0 and infinity to one. The derivative is 1/(1−u)².",
  "Write every linear factor over the common denominator 1−u before taking roots.",
  "Combine the powers with the Jacobian. At the new upper endpoint take a one-sided limit rather than inserting infinity."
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
  "Expand cos((b−1)x) as cos(bx)cos x+sin(bx)sin x in the lower-index integral.",
  "In the second term recognise the derivative of cosᵃx. Integrating by parts contributes b/a times the original integral, with boundary terms zero.",
  "This gives I(a,b)=a I(a−1,b−1)/(a+b). Repeat until one index reaches zero and evaluate the base case."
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
  "Adding the cosine addition and subtraction formulas gives twice cos a cos 3a.",
  "For the sine version use sin(4a)+sin(−2a). This gives 2 sin a cos 3a=sin 4a−sin 2a.",
  "Transform the original equation before factoring. List zeros of any discarded factor separately and include both endpoints."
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
  "The derivatives are 12 cos²t sin t and 12 cos³t. Away from exceptional parameters the tangent slope is cot t.",
  "The normal slope is therefore −tan t. Use the given point to write the line without dividing by a coordinate.",
  "For the envelope differentiate the line equation with respect to its parameter and solve both equations. Return to the exceptional parameters separately."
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
  "Differentiate eˣ/x. The derivative is eˣ/x−eˣ/x², the difference of the two integrands.",
  "Thus the two integrals agree exactly when the endpoint values of eˣ/x agree, provided the interval avoids zero.",
  "On x positive the function decreases up to one and then rises. Two different positive endpoints must straddle one."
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
  "Multiply the parametric coordinates to get xy=c². In particular neither coordinate is zero.",
  "Insert x=ct and y=c/t into the circle. Multiplication by t² gives a quartic with equal leading and constant coefficients.",
  "Use Vieta to compare the sum of parameters with the sum of reciprocals. Swapping coordinates replaces t by 1/t, useful for the symmetry lines."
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