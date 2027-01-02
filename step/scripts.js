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
  "Draw the two limiting rays that just graze the building. Compare hidden lengths, because the total perimeter is the same.",
  "Call the gap on either side d=(b−a)/2. From a corner guard’s position the limiting ray has slope d/(d+a). At distance b its height is bd/(d+a). The remainder of that wall is hidden. Double it by symmetry.",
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
  "Start with the sine rule. The angle at C is 180°−3α, so AB=x sin(3α)/sin α. Using the triple angle identity gives AB=x(3−4sin²α)=x(1+2cos 2α).",
  "Drop the perpendicular to AB. The right triangle at B gives BE=x cos 2α, while BD is half of AB. Subtracting gives DE=x/2, with E between D and B.",
  "Now F is directly above or below D and CF=x. Its horizontal distance from C is x/2. So CF makes a 60° angle with the horizontal. Which of the two possible points do we need?",
  "The upper choice lies above AC, on the wrong side. Take the one below C. From C, the ray to A points α below the leftward horizontal, and the ray to F points 60° below it.",
  "Subtract those angles. Angle ACF is 60°−α. Three times this is 180°−3α, the whole angle at C. That proves the trisection."
 ],
 "2015-2-3": [
  "Count only the triangles that use the new longest rod. With length eight fixed, the second longest can be five, six or seven. The shortest must be at least eight minus the second length and strictly smaller than it.",
  "For five the choices are three and four. For six they run from two through five. For seven they run from one through six. This adds 2+4+6=12 triangles. Equality counts because flat triangles are allowed.",
  "Adding seven instead gives 1+3+5=9. So the jump from six to eight is 9+12=21. For a new rod of length 2m, put the middle length equal to m+j. The allowed shortest lengths run from m−j to m+j−1.",
  "There are 2j choices. Sum for j=1 to m−1 to obtain m(m−1). For a new length 2m−1 the corresponding counts are the odd numbers from 1 to 2m−3. They sum to (m−1)².",
  "Together these increments give (m−1)(2m−1). At m=2 we have T₄=3. Suppose the formula holds at m−1. Adding the increment gives (m−1)[(m−2)(4m−3)+6(2m−1)]/6.",
  "The bracket simplifies to m(4m+1). That proves T₂ₘ=m(m−1)(4m+1)/6. Subtract the last even increment to obtain T₂ₘ₋₁=m(m−1)(4m−5)/6. For seven rods this gives 22, matching the count."
 ],
 "2015-2-4": [
  "Tangent repeats every π, so the inverse needs a branch. The continuous choice through (0,π) is f(x)=π+arctan x. It rises between the horizontal limits π/2 and 3π/2.",
  "Now set u=x/(1+x²). It is odd, tends to zero at both ends, and has derivative (1−x²)/(1+x²)². This gives a minimum −½ at −1 and a maximum ½ at 1.",
  "The arctangent preserves order. Draw g=π+arctan u with the same turning inputs, heights π minus and plus arctan(½), and horizontal limit π at both ends.",
  "The last input w=x/(1−x²) has poles at −1 and 1. Its derivative (1+x²)/(1−x²)² is positive wherever defined. All three branches rise. At each pole w jumps from positive infinity to negative infinity.",
  "On the middle interval use h=π+arctan w. Its endpoint limits are π/2 and 3π/2. Keep those values at the poles. On the left use arctan w, and on the right use 2π+arctan w.",
  "This joins the pieces smoothly. The far left tends to zero, the far right to 2π. The poles belong to the input graph. The continuous angle itself has no vertical asymptotes."
 ],
 "2015-2-5": [
  "For one term we have tan S₁=½. Suppose tan Sₙ=n/(n+1). The next angle has tangent 1/[2(n+1)²]. Use the tangent addition formula.",
  "Multiply top and bottom by 2(n+1)³. The numerator is (n+1)[2n(n+1)+1]. The denominator is 2(n+1)³−n=(n+2)[2n(n+1)+1]. Cancelling gives (n+1)/(n+2).",
  "We also need to know which angle this describes. Initially S₁ is below π/4. If Sₙ is below π/4, the added angle is also below π/4. The sum therefore lies below π/2.",
  "In that interval a positive tangent below one forces the angle below π/4. Induction now justifies Sₙ=arctan(n/(n+1)) with no extra turns.",
  "The triangle gives tan(2αₙ)=4n²/(4n⁴−1). This is exactly 2t/(1−t²) for t=1/(2n²). Both doubled angles are acute, so αₙ is the corresponding term in Sₙ.",
  "As n grows the ratio n/(n+1) tends to one. Continuity gives the required infinite sum, arctan 1=π/4."
 ],
 "2015-2-6": [
  "Let u=π/4−x/2. The double angle formula gives 2cos²u=1+cos(π/2−x)=1+sin x. Invert and rearrange to get sec²u=2/(1+sin x).",
  "Because du=−dx/2, the first integral is −tan u+C. At x=0 and π this primitive has values −1 and 1. The definite integral is therefore 2.",
  "Write I for the integral of x f(sin x). Reflect x to π−x. Reversing the limits cancels the minus sign, and the sine stays unchanged. Thus I also equals the integral of (π−x)f(sin x).",
  "Add the two copies. The weights combine to π. Hence I is π/2 times the unweighted integral. For f(t)=1/(1+t) the answer is π.",
  "For the last part call the numerator P(x). Expand P(π−x). The cubic and quadratic terms cancel against P(x), leaving P(x)+P(π−x)=−π³. The denominator is symmetric.",
  "So we need −π³/2 times the integral of 1/(1+sin x)². The first substitution turns that integral into half the integral of sec⁴u from −π/4 to π/4.",
  "Use t=tan u. We get half the integral of 1+t² from −1 to 1, which is 4/3. Multiply by the waiting factor. The final value is −2π³/3."
 ],
 "2015-2-7": [
  "If two opposite points of the first circle lie on the second, they form a chord of length 2a. A circle of radius less than a cannot contain that chord.",
  "When r=a the chord would have to be a diameter of both circles. The centres would coincide, giving infinitely many common points. We need exactly two.",
  "For r>a put the new centre at (0,√(r²−a²)). Its equation is x²+(y−√(r²−a²))²=r². Subtract x²+y²=a² to get y=0 and hence x=±a.",
  "For two circles write the unknown centre as (u,v). Each diameter is a chord of the new circle. The perpendicular from its centre bisects that chord, giving a right triangle.",
  "Pythagoras gives (u+d)²+v²=r²−a₁² and (u−d)²+v²=r²−a₂². Subtract them. The square terms cancel and 4du=a₂²−a₁².",
  "Substitute back to get v=±√[r²−a₁²−(d+(a₂²−a₁²)/(4d))²]. The expression inside must be nonnegative.",
  "Multiply the resulting inequality by 16d². The lower bound for 16d²r² becomes (4d²+a₁²+a₂²)²−4a₁²a₂². Factor as a difference of squares to get [4d²+(a₂−a₁)²][4d²+(a₂+a₁)²]."
 ],
 "2015-2-8": [
  "Draw a radius to each touch point. Each centre is equally distant from the two tangent lines, so the centres lie on the same angle bisector through P. The right triangles at P are similar.",
  "Their hypotenuses are therefore in the ratio of the radii. In vectors r₂(x₁−P)=r₁(x₂−P). Collect P to obtain P=(r₁x₂−r₂x₁)/(r₁−r₂).",
  "Now write the same formula for Q and R using the index pairs 1,3 and 2,3. We want the vector through Q as a combination of P and R whose coefficients sum to one.",
  "Multiply P by r₃(r₁−r₂) and R by r₁(r₂−r₃). The two x₂ terms cancel. What remains is r₂(r₁x₃−r₃x₁), which equals r₂(r₁−r₃)Q.",
  "The two multipliers add to r₂(r₁−r₃). Divide by this nonzero sum. That proves collinearity because Q is P plus a scalar multiple of R−P.",
  "For distinct P and R, the midpoint requires equal multipliers. Hence r₃(r₁−r₂)=r₁(r₂−r₃), or r₂=2r₁r₃/(r₁+r₃). This also suffices. If P and R coincide then all three foci coincide."
 ],
 "2015-2-9": [
  "Instead of balancing the two masses separately, combine them into a single centre of mass G on BC. Its distance from B is 5a/8, so it is a/8 towards C from the midpoint M.",
  "The altitude AM is √3 a/2. Pythagoras gives AG²=3a²/4+a²/64=49a²/64. Thus AG=7a/8. In the hanging position AG points vertically down.",
  "The angle between AG and AM equals the angle of BC to the horizontal because both pairs are perpendicular. Hence sin θ=MG/AG=1/7.",
  "Both particles are distance a from the hinge, so their speeds have the same magnitude v. Initial kinetic energy is ½(8m)v²=4mv².",
  "The greatest rise of the centre of mass is twice AG, or 7a/4. Its potential energy increases by 8mg times this height, which is 14mga. The hinge does no work.",
  "Equate 4mv₀² to 14mga. The threshold is v₀=√(7ga/2). Strictly more speed leaves positive kinetic energy even at the highest point."
 ],
 "2015-2-10": [
  "Let x be the horizontal separation from the point under the hole, and let l be the free length. Then l²=x²+h² and l′=−V. Differentiate to get xx′=−Vl.",
  "The speed towards the hole is u=−x′=Vl/x=V/sin θ. Notice why this can exceed V. Only the component of the speed along the string shortens it.",
  "To differentiate again use x=h tan θ. We have h sec²θ times θ′ equal to −V/sin θ. Thus θ′=−V cos²θ/(h sin θ).",
  "Differentiate u=V/sin θ and substitute θ′. The acceleration towards the hole is V²cos³θ/(h sin³θ)=V²cot³θ/h.",
  "Horizontal balance of forces gives T sin θ=ma. Hence T=mV²cos³θ/(h sin⁴θ). Vertically the reaction is mg−T cos θ while contact lasts.",
  "At lift-off the reaction reaches zero. Set T cos θ=mg, cancel m and rearrange to obtain tan⁴θ=V²/(gh)."
 ],
 "2015-2-11": [
  "By symmetry A and C have opposite vertical coordinates. A is at (x−a cos θ,a sin θ). Differentiate to get (v+aθ′sin θ,aθ′cos θ). C has the same horizontal velocity and opposite vertical velocity.",
  "The table supplies no horizontal impulse. Summing horizontal momentum and cancelling m gives 3v+2aθ′sin θ=u. Both strings have fixed length, so their internal forces do no net work.",
  "Put w=aθ′ and s=sin θ. Twice the kinetic energy divided by mass gives 3v²+4vws+2w²=u². From momentum v=(u−2ws)/3.",
  "Substitution reduces the energy equation to u²/3+2w²−4w²s²/3=u². Rearranging gives θ′²=u²/[a²(3−2sin²θ)]. This is always positive.",
  "Initially θ=π/2 and v=u, so θ′ is negative. It cannot reverse continuously because its square never vanishes. The first contact is at zero. The elastic collision reverses the vertical velocities, making θ′ positive.",
  "The angle then increases until the vertical separation 2a sin θ vanishes again. The next collision is at π. For v=0 the momentum equation requires 2ws=u, in particular w positive between collisions.",
  "Square this and substitute w²=u²/(3−2s²). We obtain 4s²=3−2s², so s²=½. The angles are π/4 and 3π/4.",
  "On an increasing pass both work. On a decreasing pass w is negative and v=2u/3 at the same angles. The direction is the information lost by squaring."
 ],
 "2015-2-12": [
  "For HHT to precede THH the sequence must start HH. Starting HH, the first subsequent tail completes HHT. Otherwise a pair of heads following a tail would already complete THH. Thus the probability is ¼.",
  "With all four patterns, starting HH still gives A and starting TT similarly gives C. Each probability is ¼. The two mixed starts have total probability ½. Swapping heads and tails interchanges B and D, so they split this equally.",
  "Now retain just THH and TTH. From TT the first subsequent head completes TTH with certainty. For each other starting pair, only the most recent two letters matter after another throw.",
  "From HT a tail gives TT and a head gives TH. Thus p=(1+q)/2. From TH a head ends in THH and a tail gives HT. Thus q=p/2.",
  "From HH a head returns to HH and a tail gives HT. So r=(r+p)/2, or r=p. Solve the first two equations to get p=2/3 and q=1/3.",
  "Average over the four equally likely starts. The probability of TTH before THH is (1+p+q+r)/4=2/3."
 ],
 "2015-2-13": [
  "Separate the fixed preparation bill from the random damage. Put Z=max(X−y,0). Then C=ky+aZ. Only heights above y contribute to the expectation of Z.",
  "In the integral from y to infinity set t=x−y. The density becomes e^(−λy) times λe^(−λt). The integral of tλe^(−λt) is 1/λ by parts. Therefore E(C)=ky+(a/λ)e^(−λy).",
  "Differentiate with respect to y. The slope is k−a e^(−λy), and its derivative is aλ e^(−λy)>0. The slope increases throughout.",
  "If a≤k, the slope starts nonnegative and the minimum is y=0. If a>k it crosses zero once at y=ln(a/k)/λ. This is the unique minimum.",
  "For the second moment use the same substitution with t². Integration by parts gives twice the previous integral divided by λ. Thus E(Z²)=2e^(−λy)/λ².",
  "The fixed cost has zero variance. Subtract the square of E(Z) and multiply by a². With p=e^(−λy), Var(C)=a²(2p−p²)/λ².",
  "As y rises, p falls from one towards zero. Since 2p−p²=1−(1−p)², the variance decreases strictly as preparation spending increases."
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
  "The special inequality means that after some fixed index the comparison must always hold. We can ignore finitely many exceptions. We cannot keep moving the starting line whenever there is another exception.",
  "For part one divide 1000n≤n² by positive n. This leaves n≥1000. Choose m=1000 and the statement is true.",
  "For the second claim try two sequences that keep overtaking each other. Let s alternate between 1 and 3, and let t always be 2. Every tail contains both types of comparison, so neither eventual inequality holds. The claim is false.",
  "For the third claim let the two comparisons start at indices a and b. Choose m=max(a,b). At every index beyond that point both hold simultaneously, giving s≤t≤u. The claim is true.",
  "For the final comparison try n=4. Both sides equal 16. Suppose n²≤2ⁿ for some n≥4. We want to multiply by at most two to move on one step.",
  "The ratio (n+1)²/n² is at most (5/4)²=25/16<2. So (n+1)²≤2·2ⁿ=2^(n+1). Induction proves the claim with m=4."
 ],
 "2015-3-3": [
  "Remove the absolute value carefully. The two candidates are r=a sec θ+b and r=a sec θ−b. We can only draw portions with r≥0. When a>b and cosine is negative, even the larger candidate is at most −a+b<0.",
  "Thus sec θ is positive. The line x=a meets the ray from the origin at radius a sec θ. Move distance b in either direction along the ray. This identifies the fixed point as the origin, the line as x=a and the distance as b.",
  "The curves are symmetric about the horizontal axis. They cross it at a−b and a+b. Since x=a±b cos θ, both branches approach x=a as θ tends to either end of the right half-plane.",
  "If a<b, the plus branch on the right still exists. The minus branch survives only when 0<cos θ≤a/b. It starts at the origin on each side and approaches x=a.",
  "On the left only r=b+a sec θ can work. Put θ=π−u for the upper half. Then r=b−a sec u, nonnegative for 0≤u≤arccos(a/b). It starts at x=a−b and closes at the origin. Reflect to complete the loop.",
  "For a=1 and b=2 the upper limit is π/3. In the area formula the half cancels the two symmetric halves. Integrate (2−sec u)² from zero to π/3.",
  "Expand and integrate. The primitive is 4u−4ln|sec u+tan u|+tan u. At zero it vanishes. The area is 4π/3−4ln(2+√3)+√3."
 ],
 "2015-3-4": [
  "A real monic cubic tends to minus infinity on the left and plus infinity on the right. Its graph is continuous, so somewhere it crosses the horizontal axis. That proves a real root exists.",
  "Compare coefficients after multiplying the three root factors. Their sum gives a=−S₁. Squaring S₁ counts each square once and each pair twice. Therefore b=(S₁²−S₂)/2.",
  "Every root satisfies the cubic. Add its three equations to obtain S₃+aS₂+bS₁+3c=0. Insert our formulas for a and b, then double. This gives 6c=−S₁³+3S₁S₂−2S₃.",
  "Now create three complex numbers zₖ=rₖ exp(iθₖ). By de Moivre, the imaginary parts of the first three power sums are exactly the three sine sums in the question. Each vanishes.",
  "The coefficient formulas therefore make the monic cubic with these roots real. By our first argument at least one root is real. Its radius is positive and the angle interval excludes both ends at ±π, so its angle must be zero.",
  "If the first angle is zero, divide out that real linear factor. The remaining real quadratic has either two real roots, both at angle zero, or a conjugate pair with opposite arguments. Either way θ₂=−θ₃."
 ],
 "2015-3-5": [
  "Imagine √2=p/q for positive integers p and q. Then q√2=p is an integer, so the set is nonempty and has a least positive member k.",
  "Both k and k√2 are integers. Their difference j=(√2−1)k is therefore an integer. Multiply j by √2. The result 2k−k√2 is also an integer, so j passes the membership test.",
  "But 1<√2<2, so 0<j<k. That contradicts minimality. We never needed to assume the original fraction was in lowest terms.",
  "Now put t equal to the cube root of two. If t is rational so is t². Conversely if t² is rational, t=2/t² is rational. This establishes the equivalence.",
  "Assume both are rational. Choose the smallest positive integer k such that kt and kt² are both integers. A product of their denominators shows this is possible.",
  "Again try j=(t−1)k. We have jt=kt²−kt and jt²=2k−kt², both integers. Because 1<t<2, j is a smaller positive member. The contradiction rules out both rationalities."
 ],
 "2015-3-6": [
  "The useful identity is 2v−u²=(w−z)². Real w and z give real u and v and a nonnegative square. For the converse, wz=(u²−v)/2, so w and z solve t²−ut+(u²−v)/2=0.",
  "The discriminant is 2v−u². Real coefficients and a nonnegative discriminant give two real roots, possibly equal. That proves both directions.",
  "The new equations give w+z=u and w²+z²=u²−2/3. Therefore wz=1/3. Expand the cube of the sum to get w³+z³=u³−3wzu=u³−u.",
  "Substitute into the last equation. We obtain u³−(1+λ)u+λ=0. Try u=1, then divide out that factor. The result is (u−1)(u²+u−λ)=0.",
  "The quadratic has discriminant 1+4λ>0. Its two different real roots coincide with the other candidate only if 1+1−λ=0. The exception is λ=2. Each u gives a complex pair by solving the quadratic for w and z.",
  "Are they always real? Choose u=1, valid for every positive λ. The two numbers solve t²−t+1/3=0. Their discriminant is −1/3. This is a counterexample, even though their sum is real."
 ],
 "2015-3-7": [
  "Ordinary differentiation lowers the power by one. Multiplying by x puts it straight back. Thus D applied to xᵃ gives axᵃ, and a second application gives a²xᵃ.",
  "Repeat this observation. A polynomial term cⱼxʲ becomes cⱼjⁿxʲ after n applications. The leading coefficient becomes cᵣrⁿ, nonzero because r≥1. The degree stays r.",
  "For the divisibility argument suppose the current expression is (1−x)ᵏQ(x) with k positive. Apply the product rule and multiply by x.",
  "Factor out (1−x)^(k−1). What remains is x[(1−x)Q′−kQ], still a polynomial. So each application removes at most one guaranteed factor.",
  "Start with k=m and Q=1. After n applications at least m−n factors remain. Since n<m, evaluating at x=1 gives zero.",
  "Finally expand (1−x)ᵐ by the binomial theorem before applying the operator. Each term gains rⁿ. At x=1 the powers of x disappear and the sum of (−1)ʳ C(m,r) rⁿ must be zero."
 ],
 "2015-3-8": [
  "Move everything to one side and multiply by dx. Group the result as x dy−y dx plus x dx+y dy. The polar substitution is easier if we simplify those two pieces separately.",
  "Differentiate x=r cos θ and y=r sin θ. In the first combination the dr terms cancel, leaving r²dθ. In the second the angular terms cancel, leaving r dr.",
  "Thus r²dθ+r dr=0. Divide by positive r. The equation r′+r=0 gives r=C e^(−θ) with C>0. Each full turn multiplies the radius by e^(−2π), an inward spiral.",
  "For part two the new terms contribute −r²(x dy−y dx). Hence r dr+(1−r²)r²dθ=0. Divide by r to get r′=r³−r.",
  "Set u=1/r². Its derivative is −2r′/r³=2u−2. Thus u−1=A e^(2θ), giving r²=1/(1+A e^(2θ)). This substitution keeps the constant solution.",
  "If A=0 draw the unit circle. For positive A the curve stays inside it. It approaches radius one in the distant past and spirals into the origin as θ increases.",
  "For negative A the denominator must remain positive. The radius begins just above one and grows without bound as θ approaches ½ln(−1/A) from below. The branch escapes along that limiting direction."
 ],
 "2015-3-9": [
  "At displacement x the length is L=√(a²+x²). The extension is L−a. Elastic energy is λ(L−a)²/(2a). There is no work by the smooth rail, so add this to the kinetic energy and equate to mv²/2.",
  "Multiplication by 2/m gives speed squared v²−k²(L−a)² with k²=λ/(ma). At the turning point the speed is zero and the extension is positive. Thus L=a+v/k.",
  "Square and subtract a². The greatest displacement is x₀=√(2av/k+v²/k²). For acceleration at that point use force directly. Dividing an energy derivative by the speed at rest would need extra care.",
  "The string pulls towards the peg with tension λ(L−a)/a. Its component back along the rail is that tension times x/L. Therefore acceleration at the turn is −kvx₀/(a+v/k).",
  "Symmetry makes the period four times the outward travel time. Integrate 4 dx/√[v²−k²(√(a²+x²)−a)²] between zero and x₀.",
  "To keep the endpoint fixed let L−a=(v/k)u². Then u runs from zero to one and speed is exactly v√(1−u⁴). Also x=u√(2av/k+(v/k)²u²).",
  "When v is much smaller than ka, dx/du is approximately √(2av/k) uniformly over this interval. Pull the constant out. The period is approximately √(32a/(kv)) times the integral of 1/√(1−u⁴) from zero to one."
 ],
 "2015-3-10": [
  "Use e=(sin θ, cos θ) along the rod and n=(cos θ,−sin θ) perpendicular to it. The two positions are (x,y) plus or minus ae. Differentiating e gives θ′n and differentiating n gives −θ′e.",
  "The upper velocity is (x′+aθ′cos θ, y′−aθ′sin θ). The lower velocity has both rotational signs reversed. The corresponding accelerations are (x″,y″) plus or minus a(θ″n−θ′²e).",
  "For the upper particle multiply that acceleration by m and equate it to −Te+(0,−mg). For the lower particle use +Te+(0,−mg). Adding cancels tension and rotation, giving x″=0 and y″=−g.",
  "Subtract the two equations. The force difference lies along the rod. Dot with n and both the tension and radial acceleration drop out, giving θ″=0.",
  "Initially θ=0. The horizontal velocities give x′+aθ′=u and x′−aθ′=0. Thus x′=u/2 and θ′=u/(2a). The initial vertical speed of the midpoint is v.",
  "The angular speed is constant, so a quarter turn takes t=πa/u. Both ends meet the table together when y=h+vt−gt²/2=0. Insert the time and multiply by 2u² to get 2hu²=π²a²g−2πuva."
 ],
 "2015-3-11": [
  "Take moments on the massless rod about its hinge. The hinge reaction has zero moment. With only one other force, that force must lie along the rod. The rod therefore pushes the particle upwards and towards the rotation axis.",
  "Call the magnitude F. The vertical equation is F cos α=mg. The horizontal component provides the centripetal force at radius r−d sin α, so F sin α=mω²(r−d sin α).",
  "Divide horizontally by vertically. We get a tan α=r−d sin α where a=g/ω². Multiplication by cot α yields r cot α=a+d cos α. The hinge pushes the rod upwards and inwards along its length with magnitude mg/cos α.",
  "With two particles each force need no longer be along the rod. For particle i the rod supplies upward component mᵢg and inward component mᵢω²(r−dᵢ sin β). Reverse these forces to find their action on the rod.",
  "The moment arms for the vertical and horizontal components are dᵢ sin β and dᵢ cos β respectively. Balance the total moments, then divide by ω² sin β times the sum of mᵢdᵢ.",
  "This gives r cot β=a+b cos β, where b=(m₁d₁²+m₂d₂²)/(m₁d₁+m₂d₂). As a check this weighted average lies between the two attachment distances."
 ],
 "2015-3-12": [
  "For remainders modulo six each value from zero through five occurs once. Thus G=(1+x+x²+x³+x⁴+x⁵)/6. When combining throws reduce exponents modulo six, which means replacing x⁶ by one.",
  "Multiplication by any power of x simply rotates the six equal coefficients. Hence G² reduces to G. By induction so does every positive power. The constant coefficient, and therefore the probability of divisibility by six, is 1/6.",
  "Modulo five there is one extra occurrence of remainder one. Put y=1+x+x²+x³+x⁴. Then G₁=(y+x)/6. This time reduce with x⁵=1, so xy=y and y²=5y.",
  "Squaring gives G₂=(x²+7y)/36. More generally in (x+y)ⁿ every term containing y becomes a multiple of y. Only the term xⁿ remains separate.",
  "Write Gₙ=(xʲ+Cy)/6ⁿ with j the remainder of n modulo five. Probabilities sum to one. Setting x=1 gives 1+5C=6ⁿ, so C=(6ⁿ−1)/5.",
  "For j nonzero only Cy contributes to the constant coefficient. The answer is (1−6⁻ⁿ)/5. When j=0 include the extra 1/6ⁿ. The answer becomes (1+4·6⁻ⁿ)/5."
 ],
 "2015-3-13": [
  "Think of a uniformly chosen point in the unit square. For S=X+Y and 0≤s≤1 the event S≤s is a triangle with legs s. Its area is s²/2. For 1≤s≤2 subtract the opposite triangle, giving 1−(2−s)²/2.",
  "Outside this range the distribution function is zero below and one above. Differentiating gives density s below one and 2−s above it.",
  "For T=1/S, the inequality reverses. The distribution is 1−Fₛ(1/t) for positive t. Differentiating gives fₛ(1/t)/t². Thus the density is zero below ½, then 2/t²−1/t³ up to one, then 1/t³.",
  "Multiply by t for the mean. From ½ to 1 integrate 2/t−1/t² to obtain 2ln 2−1. From one to infinity integrate 1/t² to obtain 1. The mean is 2ln 2.",
  "Now put R=Y/X. Below zero its distribution is zero. The area below y=rx is r/2 up to r=1, then 1−1/(2r) by removing the triangle in the upper left.",
  "We want U=1/(1+R). For 0<u<1 its distribution is 1−Fᵣ((1−u)/u). The switch occurs at u=½. Below that point we have u/[2(1−u)]. Above it we have 1−(1−u)/(2u).",
  "Differentiate. The density is 1/[2(1−u)²] on the lower half, 1/(2u²) on the upper half and zero outside. Swapping X and Y turns U into 1−U without changing its distribution, so its mean is ½.",
  "For the requested check integrate u times the density. On the lower half substitute v=1−u to get (1−ln 2)/2. On the upper half the integral of 1/(2u) gives (ln 2)/2. They add to ½."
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
const EXPLAIN={
 "2015-1-1": {
  "0": [
   "How do we sketch something we could never evaluate accurately by hand? Split the problem into decisions. Where is the graph above the axis? Where is it going up? Those are different questions.",
   "The sign of the function answers the first. The sign of its derivative answers the second. Give each its own line on your working paper. We’ll need both when we start counting roots."
  ],
  "2": [
   "Here’s how I found those brackets. To get the leading term we need two x times x. To get a positive constant and a negative middle term, try two negative numbers.",
   "Put the minus two next to the single x. The cross terms are minus four x and minus x. Together that gives exactly the minus five x we wanted.",
   "Shade the interval between the roots. Only one bracket is negative there. Outside that interval the brackets agree in sign. This immediately rules out a sketch that bounces off either root.",
   "On the far left we have a race. The quadratic grows, but the exponential shrinks. Use the limit supplied in the question on each of the three terms separately. All three go to zero."
  ],
  "3": [
   "Let’s actually collect the terms. The squared term stays. Minus five x plus four x gives minus x. Two minus five gives minus three. Now factor that new quadratic."
  ],
  "4": [
   "A useful check is to pick zero. The function there is positive, yet the derivative is minus three. So draw a falling stroke through the vertical axis at height two.",
   "At minus one, the polynomial gives two plus five plus two. That’s nine. Multiply by e to the minus one. At one and a half, the polynomial gives four and a half minus seven and a half plus two, which is minus one.",
   "Notice how the order of the features checks out. We reach a peak before the first zero. We reach the trough between the two zeros. Both are consistent with the sign chart."
  ],
  "7": [
   "If the examiner asks for justification, divide the graph into three strictly monotone pieces. Each horizontal line can meet a given piece at most once. Count a shared endpoint just once.",
   "Try the line at height two. You already know one solution, zero. There’s another before the peak, and a third after the second crossing. This is a quick check on the trickiest interval."
  ],
  "9": [
   "Here’s a common mistake. Reflecting the right half gives the symmetry, but it doesn’t give the new horizontal scale. The old crossing at two moves to root two. Check that by squaring it."
  ],
  "10": [
   "You can check the second graph without drawing it again. Its derivative vanishes at zero and where the old derivative vanishes at a nonnegative input. That leaves exactly three turning points."
  ]
 },
 "2015-1-2": {
  "0": [
   "At first glance the final cubic looks unrelated to the angle in part one. Look at the ratio of the coefficients. We want to make a cubic term and a linear term look like a familiar trig identity.",
   "Keep that aim in view. The first part gives the exact values. The middle part tells us how to manufacture several roots from one angle. The last part connects the two."
  ],
  "1": [
   "Write out the cosine products. Root two over two times root three over two gives root six over four. Root two over two times a half gives root two over four.",
   "Add these. If your answer looks different from the printed result, pull root two out of the numerator. Root two over four is the same as one over twice root two."
  ],
  "2": [
   "As a sense check, fifteen degrees is close to zero. Its sine should be small and positive. The difference of these surds has precisely that property. The sum would be far too large.",
   "Where does the triple angle identity come from? Expand cosine of twice t plus t. We have cosine of twice t times cosine t, minus sine of twice t times sine t.",
   "Write c for cosine t. The first product is twice c cubed minus c. The second is twice c times one minus c squared. Subtract, and the cubed terms reinforce each other."
  ],
  "3": [
   "Why choose a third of a turn? We want the cosine after tripling to stay exactly the same. A change of one hundred and twenty degrees becomes three hundred and sixty degrees."
  ],
  "4": [
   "Cosine of one hundred and twenty degrees is minus a half. Its sine is root three over two. Reversing the angle reverses the sine, which explains the two different signs."
  ],
  "5": [
   "Test the exceptional case where alpha is zero. The first root is one. Both of our other expressions give minus a half. The quadratic becomes the square of two x plus one. So the repeated value is genuine.",
   "Now suppose we try y equal to some constant times cosine t. Cubing multiplies the leading term by the cube of that constant. The linear term picks up just one copy.",
   "To get a ratio of four to minus three we need the square of our constant to equal four. Take the positive choice, two. Divide the equation by two. Cosine of three t must equal root two over two.",
   "Take three t to be forty five degrees. There’s our fifteen degrees from part one. For the other angles add a third of a turn each time."
  ],
  "6": [
   "To check the last sign, two hundred and fifty five degrees is just short of the downward vertical. Its cosine is small and negative. Of our three answers only the difference in that order can work."
  ]
 },
 "2015-1-3": {
  "0": [
   "Suppose a guard walks from a corner to the middle of a wall. They lose the diagonal view, but the obstruction is now directly in front. Which matters more? That depends on how much space surrounds the building.",
   "Draw two plans at the same scale. Put the guard at the bottom left of one plan and at the bottom centre of the other. We’ll measure wall length, so ignore the area behind the building."
  ],
  "1": [
   "Mark the lower left corner of the outer square as the origin. The inner square starts at distance d along each axis. Two gaps and one building width give b. That’s why the gap is half the difference.",
   "For the corner guard, the ray to the nearest building corner actually goes straight into the building. Use the lower right and upper left corners instead. Those are the two rays that just graze it."
  ],
  "2": [
   "Track the shallow ray. It runs across a distance d plus a and rises by d. Continue in the same direction until the horizontal run is b. Multiply both distances by the same factor.",
   "Below that point on the right wall the view is clear. Above it the building gets in the way. The top wall gives the same hidden length because reflecting across the diagonal swaps these walls."
  ],
  "3": [
   "Try b equal to four and a equal to two. The gap is one. The shallow ray rises one unit for every three across. On the right wall only the bottom four thirds are visible.",
   "That leaves eight thirds hidden on each far wall. Our formula gives sixteen thirds in total. Keep this example for the second guard."
  ],
  "4": [
   "Imagine a torch at the midpoint. The beam between the rays gets wider as you move away. Its width grows from a at distance d to b at distance b precisely when a equals d.",
   "Replace d by half the difference. The equality becomes twice a equals b minus a. So b equals three a. The split in the question comes straight from the geometry."
  ],
  "6": [
   "What happens if the projected width is too big? You can’t count imaginary wall beyond the corners. Follow the right ray only until it meets the right wall.",
   "The half width has grown from half a to half b. Multiply the height d by b over a. That tells us where the visible section stops on either side.",
   "In our example the stopping height is two. The whole top wall and two units on either side are hidden. That’s eight units, more than sixteen thirds. The corner wins."
  ],
  "7": [
   "At the boundary put b equal to three a. The corner formula gives three a. The midpoint shadow is exactly the far wall, also three a. Matching answers here check both constructions."
  ]
 },
 "2015-1-4": {
  "0": [
   "There are two moving points here. The midpoint is on the parabola. The end is generally off it. Give the midpoint a capital X coordinate so we don’t substitute the endpoint into the parabola by mistake.",
   "A point on a plane curve supplies a position. A tangent supplies a direction. Together these tell us exactly where to place a rigid rod of a known length."
  ],
  "1": [
   "The angle is measured upwards from the positive horizontal. The slope is rise divided by run, which is tangent of that angle. Equating the two slopes gives the horizontal coordinate of the midpoint.",
   "Why that interval of angles? The midpoint can start at zero and move arbitrarily far right. Its slope starts at zero and grows without bound. It never becomes vertical at any finite position."
  ],
  "2": [
   "Check the distance. Square each component of the displacement and add them. The cosine squared and sine squared sum to one, so the displacement has length b. That’s half the rod.",
   "At zero angle the midpoint is the origin. Our chosen end is b units to its left. The opposite choice would put it on the right and it could never reach the vertical axis for positive angles."
  ],
  "3": [
   "Let’s find that intercept a second way. At contact the horizontal component of the half rod is twice t. Its vertical component must therefore be twice t times the slope, or twice t squared.",
   "Starting at height t squared and moving down twice t squared lands us at negative t squared. This confirms that A is below the origin. Draw that point before deciding which area to integrate."
  ],
  "4": [
   "At a typical horizontal position the top of our vertical strip is the parabola. Its bottom is the tangent. Even when that bottom is negative, subtracting it gives the full height.",
   "Expand the square to check. A quarter of x squared, minus t times x, plus t squared. At the midpoint the gap vanishes, and at the axis the gap is t squared."
  ],
  "6": [
   "Want a geometric check? Draw the horizontal axis through the region. The area under the parabola from zero to twice t is two thirds of t cubed.",
   "The tangent crosses the horizontal axis at t. Below the axis on the left we add a triangle of base t and height t squared. On the right we remove a triangle of exactly the same size.",
   "Those triangles cancel. That explains why the answer is simply the area under the parabola, even though the bottom edge of the region is tilted."
  ]
 },
 "2015-1-5": {
  "0": [
   "Before you integrate, circle the letter after the d. That’s the variable that moves. Here it’s t. For each value of x we get a new integral, and the answer to that integral is one height on our graph.",
   "Try x equal to two. The integrand is t minus one. Between one and three it makes a triangle with base two and height two. The area is two. That’s one point our formula must pass through."
  ],
  "1": [
   "The power rule says to add one to the exponent and divide by the new exponent. The old exponent is x minus one. Adding one gives x. This is exactly where the denominator comes from.",
   "What if x were zero? Then we’d be integrating one over u right down to zero. The logarithm would diverge. So the restriction in part one is doing real work."
  ],
  "2": [
   "The numerator is an exponential with base two. Write it as e raised to x times the natural log of two. That gives the extra logarithm when we differentiate using the quotient rule."
  ],
  "3": [
   "At the turning point, x times the natural log of two equals one. So the numerator is e to the one, and dividing by x multiplies by the natural log of two.",
   "Check the left end. The numerator approaches one while the denominator shrinks to zero through positive values. At the right end, exponential growth beats linear growth. Both ends fit our minimum."
  ],
  "4": [
   "To find that antiderivative from scratch, call the expression inside the root u. Its derivative with respect to t is negative two x. Take out the reciprocal of that constant.",
   "Integrating one over root u gives twice root u. The two cancels. Remember which endpoint comes first. At t equal to one we get the square of one minus x."
  ],
  "5": [
   "A square root cannot return a negative number here. Try x equal to three. The square of one minus three is four. Its square root is two, even though one minus three was negative.",
   "Split the number line wherever either bracket changes sign. Inside the middle interval the numerator simplifies to twice x. On the right it becomes two. On the left it becomes minus two."
  ],
  "6": [
   "The middle formula involved dividing by x. Check zero in the original integral. The integrand becomes one everywhere on an interval of length two. The missing point belongs on the plateau."
  ],
  "7": [
   "At x equal to one the singularity looks like one over the square root of twice the distance to the endpoint. Its integral involves a square root, which tends to zero there. That explains why the endpoint is safe."
  ]
 },
 "2015-1-6": {
  "0": [
   "Let’s separate what holds for any quadrilateral from what depends on those right angles. The midpoint construction itself will make a parallelogram. We then need a reason its adjacent sides are equal and perpendicular.",
   "Draw the diagonals from A to A prime and from B to B prime. If the midpoints puzzle you, hide the other half of the figure and look at a single triangle."
  ],
  "1": [
   "A quarter turn maps the vector from O to A onto the vector from O to B. The angle tells us the direction and the equal lengths tell us there’s no scaling.",
   "In coordinates, a clockwise quarter turn takes a horizontal and vertical pair to the vertical component followed by the negative horizontal component. Test it on a vector pointing right. It now points down.",
   "This rule works component by component, so rotating a difference gives the same result as subtracting two rotated vectors. That’s the key fact behind the next cancellation."
  ],
  "2": [
   "Give the four midpoints names M, N, P and Q, in order. To get the side from M to N, subtract the position of M from the position of N. The two halves of B cancel.",
   "This is the vector version of the midpoint theorem. The side runs parallel to the diagonal from A to A prime and has half its length."
  ],
  "3": [
   "Repeat with P minus N. This time the halves of A prime cancel. What remains is half the difference between the two rotated vectors. Hence the second side is an exact quarter turn of the first."
  ],
  "4": [
   "Why check the other two sides? One right angle and two equal adjacent sides could still belong to a kite. Here the opposite side vectors are negatives, which guarantees the parallelogram.",
   "Now imagine moving A prime around a circle centred at O. The radius stays fixed. Our whole area problem has become a question about the longest segment you can draw from A to this circle."
  ],
  "5": [
   "By the triangle inequality that segment can never exceed the sum of the two radii. We reach the bound only if we can travel from A through O to A prime without changing direction.",
   "Is that arrangement allowed? Put A to the right and A prime to the left. Their rotated partners lie below and above O. Joining them in order encloses O exactly as required."
  ],
  "6": [
   "The angle we maximised was between the two A vectors. The question asks for the angle starting at B. Subtract the quarter turn and we have the requested right angle."
  ]
 },
 "2015-1-7": {
  "0": [
   "Think of a as a slider. Freeze the slider, find the highest point of the allowed part of the cubic, and write down its height. That height is the value of M for this setting.",
   "There are two different ways the formula can change. Two candidates can trade places in height, or a candidate can leave the allowed interval. We’ll see both."
  ],
  "1": [
   "Set each factor equal to zero. One stationary point is at the origin. The other is at a divided by three. Since a is nonnegative, the second point is always on or to the right of zero.",
   "Compare that second position with the right boundary. It reaches one exactly when a is three. Beyond three we must discard this candidate, even if its formula gives a very attractive height."
  ],
  "2": [
   "Let’s check the substitution into the cubic. Three a times a squared over nine gives a cubed over three. Six times a cubed over twenty seven gives two a cubed over nine. Subtract to get a cubed over nine.",
   "At the negative endpoint, cubing a negative number gives a negative. The minus sign in front of the cube turns that contribution positive. So the left endpoint beats zero for every allowed a."
  ],
  "3": [
   "At a equal to zero our two stationary points coincide. The function is simply negative six x cubed. It falls through a horizontal tangent and the highest point is still the left endpoint.",
   "For positive a below three, the derivative on the positive side changes from positive to negative. That means the interior peak already beats the right endpoint. Only the left endpoint can challenge it."
  ],
  "4": [
   "How would we spot that factorisation under exam pressure? Try the small integer divisors of two. Substituting two gives eight minus six minus two, which vanishes.",
   "Divide by a minus two. You get a squared plus twice a plus one. That’s a perfect square and strictly positive on our domain. The sign is decided entirely by a minus two.",
   "At the first switch the height is eight ninths. Two different inputs achieve it, negative one third and positive two thirds. The maximum value is unique even though the winning input isn’t."
  ],
  "5": [
   "At three, the peak height is three and the value at the right endpoint is also three. This time the candidates have merged into the same point. That’s a different kind of switch."
  ],
  "6": [
   "Test the three ranges with a equal to one, two and a half, and four. You should see the winning location move from the left edge to the interior and finally to the right edge."
  ]
 },
 "2015-1-8": {
  "0": [
   "This question is asking about a sum which looks hard to evaluate. Fortunately we only need to prove that certain numbers divide it. We can work with remainders instead of finding a formula for every power.",
   "Use the first part as a clue. The ordinary sum contains two consecutive factors with a single two divided out. Our job is to recover exactly those factors from the odd powers."
  ],
  "2": [
   "Try the case of five terms. Pair one with five and two with four. Each pair totals six. The middle term is three, half of six. This explains how the same answer works with an odd number of terms.",
   "For the power sum we need a slightly different pairing first. Suppose the modulus is seven and the exponent is three. One cubed plus six cubed is two hundred and seventeen. That is thirty one lots of seven."
  ],
  "3": [
   "Six has the same remainder as negative one modulo seven. Cubing preserves this relationship. The cube of negative one cancels the cube of one. This is exactly why the odd exponent matters."
  ],
  "4": [
   "Try an even exponent instead. One squared plus six squared is thirty seven, leaving remainder two. We’ve identified the point where the proof would fail.",
   "Now take n equal to six. Pair one with five and two with four. Six itself causes no problem. But three sits exactly in the middle, so we must count its power only once."
  ],
  "5": [
   "For cubes that middle term is twenty seven. Six does not divide it, although three does. That’s why we keep half of n as a guaranteed factor in the even case.",
   "To find our second factor change partners. With six terms, one pairs with six, two with five and three with four. All these pairs now cancel modulo seven. We have gained a factor of seven."
  ],
  "6": [
   "In our example we know that three and seven both divide the sum. Because they share no prime factor, twenty one divides it. Twenty one is exactly the ordinary sum from one to six.",
   "Compare that with knowing that four and six divide twelve. Their product certainly doesn’t divide twelve. This is why we have to justify the coprimality step in the general proof."
  ],
  "7": [
   "For odd n the unpaired term appears in the second pairing instead of the first. Either way we divide the even member of the consecutive pair by two, and the product is the same triangular number."
  ]
 },
 "2015-1-9": {
  "0": [
   "Imagine two balls launched from level ground. One stays in the air longer, but the other starts later. Which one comes down last? We can’t tell until we put both events on the same clock.",
   "Draw a horizontal time line. Mark the launch time t, then mark the instant of landing further along. The gap between the marks is the time of flight. The right hand mark is what we need to maximise.",
   "Call the time since one particular launch s. During this flight the vertical height is the initial vertical speed times s, minus half g times s squared.",
   "Set the height equal to zero and factor out s. One solution is zero. That just describes the starting point. The other solution gives twice the initial vertical speed divided by g."
  ],
  "1": [
   "Why does differentiating require a chain rule? We’re comparing different launches. Waiting a little longer changes the angle, so it also changes how long the next flight will last.",
   "The derivative of the release time is one. The derivative of the flight time is twice u over g times cosine of the angle, multiplied by negative lambda.",
   "Now look at the definition of k. Twice lambda times u divided by g is its reciprocal. So the derivative compares one second of delayed release with the flight time we lose by waiting."
  ],
  "2": [
   "Check the endpoint values. The angle begins at sixty degrees and ends at thirty. The cosine therefore increases from one half to root three over two.",
   "If k is between those values, the derivative starts positive and finishes negative, allowing equality at either end. There’s just one place where cosine equals k. That must give the latest arrival.",
   "At either boundary value the stationary point sits at an endpoint. The same formula works because the derivative has just one sign throughout the rest of the interval.",
   "Now switch from the clock to the distance. Horizontal speed is constant during each flight. Multiply u cosine alpha by the time in the air. The waiting time before release contributes no distance."
  ],
  "3": [
   "Both angles are acute, so the sine is the positive square root of one minus cosine squared. We can substitute directly without ever finding the angle in degrees.",
   "What if k drops below a half? Cosine is now larger than k even at its smallest value. Dividing by positive k gives something larger than one. Subtracting that from one always gives a negative value."
  ],
  "4": [
   "Check that the two cases meet. Insert one half into the first formula. Twice k becomes one, and the square root becomes root three over two. Exactly the same distance comes out."
  ]
 },
 "2015-1-10": {
  "0": [
   "Picture a window on the back of the bus. Rain is moving north with the bus. If the bus moves at exactly the northward speed of the drops, what would you see through the window?",
   "The drops would appear to move straight down. The back and front would stay dry, but the roof would still get wet. Whether that speed is best depends on the length of the journey in time.",
   "Start with a stationary bus as requested. Give the bus a width B. In one second all drops within a vertical distance v sine theta above a horizontal collecting surface can reach that level."
  ],
  "1": [
   "The roof area is a times B. Multiply by the downward speed to find the volume of air swept out each second. Multiply again by the uniform amount of water per unit volume.",
   "For the back face use height times width and the horizontal speed. The width and the water concentration are common to both terms. We can leave them out of a proportionality."
  ],
  "2": [
   "Imagine increasing the speed through the matching value. The rain first catches up from behind. Then its horizontal motion relative to the bus vanishes. Finally the front of the bus runs into the drops.",
   "A signed difference would make one of those rates negative. Taking its magnitude gives the amount collected, regardless of which end gets wet."
  ],
  "3": [
   "If the trip covers distance D, it lasts D divided by u seconds. Multiplying the rate by that time is crucial. A speed that minimises collection in one second might take far too many seconds."
  ],
  "4": [
   "Above the matching speed, reverse the subtraction inside the absolute value. Height times u divided by u gives a constant h. Group the two remaining terms over u."
  ],
  "5": [
   "Try comparing a speed with twice that speed, both above the threshold. The constant stays fixed. The fraction halves. A positive fraction gets smaller, but a negative fraction moves upwards towards zero.",
   "In that negative case the amount decreases up to the matching speed and increases afterwards. So choose the matching speed if it’s allowed. If the speed limit comes first, stop at that limit.",
   "In the zero case the whole fraction disappears. Any extra rain collected at the front is exactly balanced by the shorter time the roof spends out in the rain."
  ],
  "6": [
   "Coming back, we’re travelling against the rain. The horizontal relative speed is the sum. The total per unit distance becomes h plus a strictly positive constant divided by speed. That’s why the fastest choice wins on return."
  ]
 },
 "2015-1-11": {
  "0": [
   "Draw a cross section with the plane rising to the right. Put the heavier cylinder uphill. Start with two separate force diagrams. We’ll combine them later, once we know the directions of friction.",
   "Equal radii put both centres the same perpendicular distance above the plane. So the line joining them runs parallel to the slope. The normal contact force between the cylinders lies along this line.",
   "Now the subtle point. Friction at the contact between the cylinders lies perpendicular to that line. It runs away from the plane on one cylinder and towards the plane on the other."
  ],
  "1": [
   "Moments tell us about magnitudes. What about directions? Imagine the friction from the ground acting uphill on the upper cylinder. About its centre that gives an anticlockwise moment.",
   "The point touching the other cylinder is on the downhill side. To produce the balancing clockwise moment there, the contact friction has to point away from the plane.",
   "On the lower cylinder the contact point is on the other side and the force reverses. Both changes together give the same turning sense. So the lower ground friction also points uphill.",
   "We’ve assumed a direction. The next equation will give a positive magnitude, which checks it. Reversing both ground forces would leave nothing to balance the downhill weight of the pair."
  ],
  "2": [
   "Why does the contact force vanish when we combine the diagrams? Each push belongs to an equal and opposite pair. On a single cylinder we must keep it. For the whole system the pair cancels."
  ],
  "3": [
   "Write the lower balance separately. Its uphill friction must balance its own downhill weight component plus the push from above. That gives F equal to W two sine alpha plus R.",
   "Subtract this from the upper equation. The two copies of F cancel, leaving twice the contact normal equal to the difference in weights times sine alpha."
  ],
  "4": [
   "Static friction can be smaller than its limiting value. Using equality would assume impending slip. We only need an inequality. Since the upper cylinder is heavier and the slope positive, the normal we divide by is positive.",
   "Notice what happens as the weights get closer together. The contact pressure shrinks but the friction required to stop turning stays substantial. That explains the large lower bound on the coefficient."
  ],
  "5": [
   "Resolve perpendicular to the plane for the upper cylinder alone. Its weight presses towards the surface. Both the plane reaction and the contact friction support it. So the plane carries less than the full perpendicular component."
  ],
  "6": [
   "The first bound used the friction coefficient between cylinders. The second used the coefficient under the upper cylinder. Label those surfaces on the sketch to avoid silently swapping the two."
  ]
 },
 "2015-1-12": {
  "0": [
   "Two different quantities are random. How many people arrive today? And among those arrivals, how many need surgery? Write X for the first count and Y for the second. We’ll change which information is given as we go.",
   "Suppose exactly three arrive and exactly one needs surgery. There are three possible choices for that person. Each choice has probability one quarter times three quarters squared. Add those three disjoint cases."
  ],
  "1": [
   "That calculation generalises because once the total is fixed we have a fixed number of independent yes or no trials. For r outside the range zero through n the probability is zero."
  ],
  "2": [
   "Now erase the information about the total. How could we get exactly two operations? There could be two arrivals and both need surgery. There could be three arrivals and exactly two need it. And so on without an upper limit.",
   "Those cases can’t overlap, because the arrival count is different in each one. So we multiply within a case and add across cases. The smallest possible arrival count for r operations is r."
  ],
  "3": [
   "Expand the combination as n factorial divided by r factorial and n minus r factorial. The n factorial cancels with the denominator of the arrival probability.",
   "Write n as r plus j. Think of j as the number who don’t need surgery. Split eight to the power n into eight to the power r times eight to the power j.",
   "Pair each eight in the first group with one quarter. That gives two per factor. Pair each eight in the second group with three quarters. That gives six per factor.",
   "The j terms now start at zero and run upwards. Everything else is constant for our chosen r. What familiar series has six to the j divided by j factorial as its terms?"
  ],
  "4": [
   "Check the mean intuitively. A quarter of eight is two. That check supports the result, but by itself it wouldn’t prove the distribution. The algebra above identifies every individual probability.",
   "For the final part imagine the twelve cases split into two boxes. If eight are in Monday’s box, Tuesday must contain four. We need the probability of that split among all possible splits.",
   "Why does the total have mean four and a Poisson distribution? Add the probabilities for each possible split. Factor out the exponential and the common factorial. The binomial expansion combines the two rates into two plus two."
  ],
  "5": [
   "There’s another way to read the result. Each of the twelve cases is equally likely to belong to either day because the rates agree. Choose eight places for Monday out of twelve."
  ],
  "6": [
   "The denominator is a power of two. The numerator is odd. That proves the fraction is already in lowest terms, which is the very last requirement of the question."
  ]
 },
 "2015-1-13": {
  "0": [
   "Write down a sample sequence. Two, five, one, five, four, six. Stop at the first six. Did we see a five? Yes. Did we see exactly one five? No. That small wording change matters in almost every part."
  ],
  "1": [
   "Check this distribution by summing over all possible stopping times. The first term is one sixth. The common ratio is five sixths. The geometric sum is one, as it should be.",
   "There’s a choice of methods here. We could condition on the stopping time in every part. But whenever only the order of certain faces matters we can make the sample space much smaller."
  ],
  "2": [
   "Let’s prove the shortcut for five and six. Call the chance of seeing five first p. A five on the first throw succeeds immediately. A six fails. The other four faces leave us facing exactly the original question.",
   "That gives p equal to one sixth plus four sixths times p. Subtract the second term. Two sixths of p equals one sixth. So p is a half. No assumption about how many throws we wait was needed."
  ],
  "3": [
   "After the first five, start fresh. We now need a six before another five. Independence gives another factor of one half. A four in between is perfectly harmless for this event."
  ],
  "4": [
   "Why can’t we multiply a half by a half for part three? Both events use the same stopping six. A late six gives both four and five more chances to appear. The events are linked.",
   "Check the one third by conditioning on the first relevant face. With probability two thirds it’s either four or five. Then we need the missing face to beat six. That chance is a half. Multiply to get one third.",
   "For the union in the last part, add the chances of exactly one five and exactly one four. Each is a quarter. Which sequences have we counted twice?"
  ],
  "5": [
   "In our filtered sequence every relevant face has probability one third. We can still have any number of ones, twos or threes between them. They’ve already been included when we filtered the throws.",
   "Compare two examples. Four, five, six belongs to both events. Four, five, five, six belongs to exactly one of the events. It must remain in the union even though it fails the overlap test."
  ],
  "6": [
   "A last numerical check. The union contains the entire event of exactly one five, so the answer can’t be smaller than a quarter. The overlap is positive, so it must be below a half. Our fraction sits between those bounds."
  ]
 }
};