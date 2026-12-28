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
total_hours: 60
ltp: "3:2:0"
status: upcoming # remove this line once classes start

# Newest first. `text` can use Markdown and $math$.
announcements:
  # - date: 2027-01-05
  #   text: Welcome! The first class is on ...

# One item per unit of the syllabus.
# `visual` lists matching modules in the visual-notes app (module id from EulerViz).
# Add `formula_sheet: /assets/pdf/<file>.pdf` to a unit when its sheet is ready.
units:
  - title: "Unit 1 – Vector Spaces"
    hours: 10
    topics: "Vector spaces, subspaces, linear independence, basis and dimension; row, column and null space of a matrix, Rank–Nullity Theorem; linear transformations."
    visual:
      - { title: "Vector spaces", id: vectorspaces }
      - { title: "Row, column & null space", id: fundspaces }
      - { title: "Linear transformations", id: lineartransform }
  - title: "Unit 2 – Vector Algebra"
    hours: 5
    topics: "Review of vector algebra: scalars and vectors, addition and subtraction of vectors, angle between two vectors, scalar triple product, multiplication of vectors, projections of two vectors."
    visual:
      - { title: "Projections (orthogonality)", id: orthogonality }
  - title: "Unit 3 – Vector Calculus"
    hours: 15
    topics: "Vector and scalar fields, derivatives of vector-valued functions, curves, tangents, arc length; gradient of a scalar field, directional derivatives, divergence and curl of a vector field; polar, cylindrical and spherical coordinate systems."
    visual:
      - { title: "Curves, tangents & arc length", id: lineint }
      - { title: "Gradient, divergence & curl", id: fields }
      - { title: "Polar coordinates", id: polar }
      - { title: "Cylindrical & spherical coordinates", id: cylsph }
  - title: "Unit 4 – Numerical Methods"
    hours: 15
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

# Week-by-week plan, filled in as the semester goes.
weeks:
  # - week: 1
  #   dates: 5–9 Jan
  #   topic: ...
  #   reading: Chapter 1
  #   due: Practice set 1

# One item per lecture, in order. Every field except `topic` is optional.
# Put PDFs in assets/pdf/ and link them as /assets/pdf/<file>.pdf
lectures:
  # - date: 2027-01-06
  #   topic: ...
  #   notes: /assets/pdf/em2-lecture-01.pdf
  #   slides:
  #   practice:
  #   video:
  #   visual: https://sumanthbhs.github.io/visualmath/... # link to the matching visual-notes module
  #   reading: Chapter 1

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
  - title: "Class notes"
    note: essential
  - authors: "Glyn James"
    year: 2016
    title: "Advanced Modern Engineering Mathematics"
    edition: "4th"
    publisher: "Pearson"
    note: essential
  - authors: "Steven J. Leon"
    year: 2010
    title: "Linear Algebra with Applications"
    edition: "8th"
    publisher: "Pearson"
    note: essential
  - authors: "S. S. Sastry"
    year: 2012
    title: "Introductory Methods of Numerical Analysis"
    edition: "5th"
    publisher: "PHI Learning"
    note: essential
  - authors: "Erwin Kreyszig"
    year: 2015
    title: "Advanced Engineering Mathematics"
    edition: "10th"
    publisher: "Wiley"
    note: recommended
  - authors: "Marsden and Tromba"
    year: 2012
    title: "Vector Calculus"
    edition: "6th"
    publisher: "W. H. Freeman"
    note: recommended
  - authors: "Dennis G. Zill"
    year: 2017
    title: "Advanced Engineering Mathematics"
    edition: "6th"
    publisher: "Jones and Bartlett India"
    note: recommended
  - authors: "B. S. Grewal"
    year: 2021
    title: "Higher Engineering Mathematics"
    edition: "44th"
    publisher: "Khanna"
    note: recommended

resources:
  - title: Visual math notes
    url: https://sumanthbhs.github.io/visualmath/
    note: interactive notes on Linear Algebra, Calculus, and Probability & Statistics
---
