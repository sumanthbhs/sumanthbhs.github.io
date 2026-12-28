---
# -----------------------------------------------------------------------------
# Course page for Engineering Mathematics – 2.
# Fill in any field below when it is known; empty fields show "To be announced".
# The short description of the course goes in the body, below the closing ---.
# -----------------------------------------------------------------------------
layout: teaching-course
permalink: /teaching/engineering-mathematics-2/
course_id: engineering-mathematics-2 # must match the id in _data/teaching.yml
title: Engineering Mathematics – 2
code: MTF111B
term: 2026-27, even semester
programme: "B.Tech, common to all programmes"
credits: 4
status: upcoming

# Newest first. `text` can use Markdown and $math$.
announcements:
  # - date: 2027-01-05
  #   text: Welcome! The first class is on ...

# One item per unit of the syllabus.
# `visual` lists matching modules in the VisualMath app (its module id).
# Add `formula_sheet: /assets/pdf/<file>.pdf` to a unit when its sheet is ready.
units:
  - title: "Unit 1 – Vector Spaces"
    topics: "Vector spaces, subspaces, linear independence, basis and dimension; row, column and null space of a matrix, Rank–Nullity Theorem; linear transformations."
    visual:
      - { title: "Vector spaces", id: vectorspaces }
      - { title: "Row, column & null space", id: fundspaces }
      - { title: "Linear transformations", id: lineartransform }
  - title: "Unit 2 – Vector Algebra"
    topics: "Review of vector algebra: scalars and vectors, addition and subtraction of vectors, angle between two vectors, scalar triple product, multiplication of vectors, projections of two vectors."
    visual:
      - { title: "Projections (orthogonality)", id: orthogonality }
  - title: "Unit 3 – Vector Calculus"
    topics: "Vector and scalar fields, derivatives of vector-valued functions, curves, tangents, arc length; gradient of a scalar field, directional derivatives, divergence and curl of a vector field; polar, cylindrical and spherical coordinate systems."
    visual:
      - { title: "Curves, tangents & arc length", id: lineint }
      - { title: "Gradient, divergence & curl", id: fields }
      - { title: "Polar coordinates", id: polar }
      - { title: "Cylindrical & spherical coordinates", id: cylsph }
  - title: "Unit 4 – Numerical Methods"
    topics: "Newton–Raphson method; Gauss–Seidel method for linear systems; interpolation: Lagrange, Newton's divided difference; linear and non-linear curve fitting; numerical integration: trapezoidal rule, Simpson's 1/3 rule, Simpson's 3/8 rule, Gaussian quadrature."
    visual:
      - { title: "Newton–Raphson", id: newton }
      - { title: "Gauss–Seidel", id: iterative }
      - { title: "Interpolation", id: interp }
      - { title: "Least-squares fitting", id: lsqnum }
      - { title: "Trapezoid & Simpson rules", id: quadrature }
      - { title: "Gaussian quadrature", id: gaussquad }

# Course outcomes, as in the course specification.
outcomes:
  - "Apply the principles of vector spaces, vector algebra, vector calculus and numerical methods to solve mathematical problems."
  - "Analyze vector spaces, linear transformations, vector fields, and numerical approximation techniques using appropriate mathematical methods."
  - "Evaluate and interpret mathematical models involving linear transformations, vector calculus and numerical methods in the investigation of engineering and interdisciplinary problems."

# Monday of week 1 (YYYY-MM-DD). With it set, the page works out each week's dates and
# highlights the current week.
start:

# Week by week. Write `planned` at the start of the semester; at the end of each week, write
# what was actually taught in `covered`. Only `week` is needed.
# Teaching order differs from the unit numbers: Unit 2 (vector algebra) comes first, while
# attendance is low in the opening weeks, then Unit 1, then Units 3 and 4. Three lectures a week:
# lectures 1-5 Unit 2, 6-15 Unit 1, 16-30 Unit 3, 31-45 Unit 4.
weeks:
  - week: 1
    planned: "Unit 2: scalars and vectors, addition and subtraction, angle between two vectors"
  - week: 2
    planned: "Unit 2: multiplication of vectors, scalar triple product, projections. Unit 1 begins: vector spaces"
  - week: 3
    planned: "Unit 1: vector spaces, subspaces, linear independence"
  - week: 4
    planned: "Unit 1: basis and dimension; row, column and null space of a matrix"
  - week: 5
    planned: "Unit 1: Rank–Nullity Theorem; linear transformations"
  - week: 6
    planned: "Unit 3: vector and scalar fields; derivatives of vector-valued functions"
  - week: 7
    planned: "Unit 3: curves, tangents, arc length"
  - week: 8
    planned: "Unit 3: gradient of a scalar field, directional derivatives"
  - week: 9
    planned: "Unit 3: divergence and curl of a vector field"
  - week: 10
    planned: "Unit 3: polar, cylindrical and spherical coordinate systems"
  - week: 11
    planned: "Unit 4: Newton–Raphson method"
  - week: 12
    planned: "Unit 4: Gauss–Seidel method for linear systems"
  - week: 13
    planned: "Unit 4: interpolation (Lagrange, Newton's divided difference)"
  - week: 14
    planned: "Unit 4: linear and non-linear curve fitting"
  - week: 15
    planned: "Unit 4: trapezoidal rule, Simpson's 1/3 and 3/8 rules, Gaussian quadrature"

# Lectures are numbered in teaching order (L01 is the first lecture taught, a Unit 2 topic).
# Files dropped in assets/courses/engineering-mathematics-2/ (named L03_notes.pdf,
# L03_slides.pdf, L03_homework.pdf and so on) are listed under their lecture by themselves.
# Add an entry here only to give a lecture a topic, a date or homework problems.
# Write maths between $ signs, e.g. "Find the rank of $A = \begin{pmatrix}1&2\\2&4\end{pmatrix}$."
lectures:
  # - n: 3
  #   topic: Linear independence
  #   date: 2027-01-08
  #   homework:
  #     - "Show that $(1,2,0)$, $(0,1,1)$ and $(1,0,1)$ are linearly independent."
  #     - "Exercise 4.3, problems 2, 5 and 7"
  #   video: https://...

# Practice sets: problems first; add `solutions` after the tutorial.
practice_sets:
  # - title: Set 1 – ...
  #   problems: /assets/pdf/<file>.pdf
  #   solutions: /assets/pdf/<file>.pdf

# Past question papers only (no schemes or answer keys).
papers:
  # - year: 2025-26
  #   exam: SEE
  #   url: /assets/pdf/<file>.pdf

assessment:
  # - component: Continuous evaluation
  #   weight: 50%
  #   details: ...

books:
  - authors: "Glyn James"
    year: 2016
    title: "Advanced Modern Engineering Mathematics"
    edition: "4th"
    publisher: "Pearson"
  - authors: "Steven J. Leon"
    year: 2010
    title: "Linear Algebra with Applications"
    edition: "8th"
    publisher: "Pearson"
  - authors: "S. S. Sastry"
    year: 2012
    title: "Introductory Methods of Numerical Analysis"
    edition: "5th"
    publisher: "PHI Learning"
  - authors: "Erwin Kreyszig"
    year: 2015
    title: "Advanced Engineering Mathematics"
    edition: "10th"
    publisher: "Wiley"
  - authors: "Marsden and Tromba"
    year: 2012
    title: "Vector Calculus"
    edition: "6th"
    publisher: "W. H. Freeman"
  - authors: "Dennis G. Zill"
    year: 2017
    title: "Advanced Engineering Mathematics"
    edition: "6th"
    publisher: "Jones and Bartlett India"
  - authors: "B. S. Grewal"
    year: 2021
    title: "Higher Engineering Mathematics"
    edition: "44th"
    publisher: "Khanna"

further:
  books:
    - title: "Calculus Volume 3"
      by: "Gilbert Strang and Edwin Herman, OpenStax (Rice University)"
      url: https://openstax.org/details/books/calculus-volume-3
    - title: "Linear Algebra"
      by: "Jim Hefferon"
      url: https://joshua.smcvt.edu/linearalgebra/
    - title: "Holistic Numerical Methods"
      by: "University of South Florida"
      url: https://nm.mathforcollege.com/
  courses:
    - title: "18.06SC Linear Algebra"
      by: "Gilbert Strang, MIT OpenCourseWare"
      url: https://www.ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011
    - title: "18.02SC Multivariable Calculus"
      by: "MIT OpenCourseWare"
      url: https://www.ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/
    - title: "Numerical Methods for Engineers"
      by: "Niket Kaisare, IIT Madras (NPTEL)"
      url: https://nptel.ac.in/courses/127106019
    - title: "Numerical Methods"
      by: "Ameeya Kumar Nayak and Sanjeev Kumar, IIT Roorkee (NPTEL)"
      url: https://nptel.ac.in/courses/111107105

---
