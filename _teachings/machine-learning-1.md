---
# -----------------------------------------------------------------------------
# Course page for Machine Learning – 1.
# Fill in any field below when it is known; empty fields show "To be announced".
# The short description of the course goes in the body, below the closing ---.
# -----------------------------------------------------------------------------
layout: teaching-course
permalink: /teaching/machine-learning-1/
course_id: machine-learning-1 # must match the id in _data/teaching.yml
title: Machine Learning – 1
code: MTE561A
term: 2026-27, even semester
programme: "M.Sc. (Mathematics), core elective"
credits: 4
total_hours: 60
ltp: "3:1:0"
status: upcoming # remove this line once classes start

# Newest first. `text` can use Markdown and $math$.
announcements:
  # - date: 2027-01-05
  #   text: Welcome! The first class is on ...

# One item per unit of the syllabus.
# `visual` lists matching modules in the visual-notes app (module id from EulerViz).
# Add `formula_sheet: /assets/pdf/<file>.pdf` to a unit when its sheet is ready.
units:
  - title: "Unit 1 – Regression and Classification"
    hours: 19
    topics: "Introduction to machine learning, types of learning (supervised, unsupervised), applications; data exploration and visualization, data cleaning and preprocessing, feature engineering; linear regression: simple and multiple, cost functions, gradient descent, bias–variance trade-off, model evaluation metrics, regularization: ridge, LASSO; logistic regression: sigmoid, cost function, decision boundary; multiclass classification, regularized logistic regression; evaluation and model diagnostics."
    visual:
      - { title: "Learning from data", id: mlintro }
      - { title: "Linear regression", id: mllinreg }
      - { title: "Gradient descent", id: mlgd }
      - { title: "Bias, variance & cross-validation", id: mlbiasvar }
      - { title: "Ridge & Lasso", id: mlregular }
      - { title: "Logistic regression", id: mllogistic }
      - { title: "Evaluating a classifier", id: mlmetrics }
  - title: "Unit 2 – Supervised Learning Algorithms"
    hours: 16
    topics: "Artificial neural networks: single-layer perceptron and learning rule, multilayer perceptron, forward and backward propagation, loss functions and gradient descent; support vector machines: margin, linear SVM, hinge loss, soft margin, kernels (polynomial, RBF); decision trees: entropy, information gain, overfitting, numeric and categorical attributes; ensembles: random forest, bootstrap, feature bagging, boosting, feature importance; model selection: cross-validation."
    visual:
      - { title: "The perceptron", id: mlperceptron }
      - { title: "Neural networks & backpropagation", id: mlneural }
      - { title: "Support vector machines", id: mlsvm }
      - { title: "Decision trees", id: mltrees }
      - { title: "Bagging, forests & boosting", id: mlensemble }
      - { title: "Cross-validation", id: mlbiasvar }
  - title: "Unit 3 – Unsupervised Learning"
    hours: 10
    topics: "Clustering: K-means, hierarchical clustering, curse of dimensionality and clustering limitations; principal component analysis: covariance matrix, eigenvectors, explained variance, geometric interpretation."
    visual:
      - { title: "K-means & hierarchical clustering", id: mlclustering }
      - { title: "Principal component analysis", id: mlpca }

# Course outcomes, as in the course specification.
outcomes:
  - "Identify and recall the foundational concepts, terminology, and scope of machine learning."
  - "Describe and differentiate supervised and unsupervised learning approaches, including linear/logistic regression, neural networks, SVMs, decision trees, K-means, and PCA."
  - "Apply appropriate machine learning algorithms to solve basic classification, regression, and clustering problems."
  - "Analyze the performance of machine learning models using standard evaluation metrics and validation techniques."
  - "Select and apply suitable machine learning techniques to model moderately complex real-world problems with justified choices."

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
  #   notes: /assets/pdf/ml1-lecture-01.pdf
  #   slides:
  #   notebook: # link to a Jupyter / Colab notebook
  #   practice:
  #   video:
  #   colab: https://colab.research.google.com/github/... # shows an "Open in Colab" button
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
  - authors: "James, Witten, Hastie, Tibshirani and Taylor"
    year: 2024
    title: "An Introduction to Statistical Learning with Applications in Python"
    publisher: "Springer"
    note: essential
  - authors: "Deisenroth, Faisal and Ong"
    year: 2020
    title: "Mathematics for Machine Learning"
    publisher: "Cambridge University Press"
    note: recommended
  - authors: "Charu C. Aggarwal"
    year: 2023
    title: "Neural Networks and Deep Learning"
    edition: "2nd"
    publisher: "Springer"
    note: recommended
  - authors: "Kevin P. Murphy"
    year: 2022
    title: "Probabilistic Machine Learning: An Introduction"
    publisher: "MIT Press"
    note: recommended
  - authors: "Christopher M. Bishop"
    year: 2007
    title: "Pattern Recognition and Machine Learning"
    publisher: "Springer"
    note: recommended
  - authors: "Hastie, Tibshirani and Friedman"
    year: 2009
    title: "The Elements of Statistical Learning"
    edition: "2nd"
    publisher: "Springer"
    note: recommended
  - authors: "Raschka, Liu and Mirjalili"
    year: 2022
    title: "Machine Learning with PyTorch and Scikit-Learn"
    publisher: "Packt"
    note: recommended
  - authors: "Aurélien Géron"
    year: 2022
    title: "Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow"
    publisher: "O'Reilly"
    note: recommended
  - authors: "Montgomery, Peck and Vining"
    year: 2024
    title: "Introduction to Linear Regression Analysis"
    edition: "6th"
    publisher: "Wiley"
    note: recommended

resources:
  - title: Visual math notes
    url: https://sumanthbhs.github.io/visualmath/
    note: interactive notes on Linear Algebra, Calculus, and Probability & Statistics
---
