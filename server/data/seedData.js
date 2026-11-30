const PROJECTS = [
  {
    id: 'mintquery',
    title: 'MintQuery',
    subtitle: 'Interactive SQL Learning Platform',
    badge: 'AI & SQL PRODUCT',
    category: 'product',
    featured: true,
    metric: 'FOUNDER & BUILDER',
    image: '/assets/images/project-mintquery-dark.svg',
    description:
      'Founded and built MintQuery — an interactive SQL learning application and guide system designed to help analysts and engineers master real-world JOINs, aggregations, window functions, and NULL handling directly in the browser.',
    highlights: [
      'Bite-sized interactive SQL challenges with instant feedback',
      'Practical curriculum covering JOINs, GROUP BY, HAVING & NULLs',
      'Clean editorial UI focused on high learner retention'
    ],
    stack: ['SQL', 'Product Strategy', 'Interactive EdTech', 'UX Architecture'],
    liveUrl: 'https://mintquery.app',
    liveLabel: 'Visit MintQuery',
    githubUrl: 'https://github.com/AnnaAnastasy'
  },
  {
    id: 'brazil-ecommerce',
    title: 'Brazil E-Commerce NLP',
    subtitle: 'Customer Review Sentiment & ML',
    badge: 'NLP & ML',
    category: 'nlp',
    featured: true,
    metric: '100K+ ORDERS',
    image: '/assets/images/project-ecommerce-dark.svg',
    description:
      'End-to-end exploratory data analysis, Portuguese text preprocessing, NLP sentiment extraction, and predictive modeling on Brazilian e-commerce customer reviews.',
    highlights: [
      'Combined EDA, TF-IDF NLP pipelines, and classification models',
      'Identified logistics bottlenecks driving negative review scores',
      'Published as a featured Kaggle Notebook & open-source repository'
    ],
    stack: ['Python', 'NLP', 'Scikit-Learn', 'Pandas', 'Seaborn'],
    githubUrl: 'https://github.com/AnnaAnastasy/Brazil-E-Commerce',
    kaggleUrl: 'https://www.kaggle.com/code/annastasy/brazilian-e-commerce-eda-nlp-ml'
  },
  {
    id: 'credit-card-fraud',
    title: 'Credit Card Fraud Detection',
    subtitle: 'Imbalanced Anomaly ML Pipeline',
    badge: 'ANOMALY ML',
    category: 'ml',
    featured: true,
    metric: '0.994 ROC-AUC',
    image: '/assets/images/project-fraud-ml.svg',
    description:
      'Machine learning anomaly detection system engineered to catch fraudulent credit card transactions under severe class imbalance using SMOTE and XGBoost.',
    highlights: [
      'Addressed extreme class imbalance with SMOTE & stratified validation',
      'Benchmarked multiple classifiers with ROC-AUC and PR-AUC metrics',
      'Minimized false positives while maximizing fraud capture rate'
    ],
    stack: ['Python', 'Anomaly Detection', 'XGBoost', 'Scikit-Learn', 'SMOTE'],
    githubUrl: 'https://github.com/AnnaAnastasy/Anomaly-Detection-Credit-Card-Fraud',
    kaggleUrl: 'https://www.kaggle.com/code/annastasy/anomaly-detection-credit-card-fraud'
  },
  {
    id: 'mnist-cnn',
    title: 'Digit Recognizer CNN',
    subtitle: 'Deep Learning Vision (MNIST)',
    badge: 'DEEP LEARNING',
    category: 'nlp',
    featured: false,
    metric: '99.51% ACCURACY',
    miniStats: { headline: '99.51%', label: 'Kaggle MNIST CNN Validation Accuracy', bars: [68, 76, 84, 91, 96, 99] },
    description: 'Convolutional Neural Network trained on MNIST achieving 0.99514 accuracy on Kaggle.',
    highlights: ['Multi-layer CNN with BatchNorm & Dropout', '0.99514 Kaggle competition score', 'Full error analysis'],
    stack: ['Deep Learning', 'CNN', 'PyTorch', 'Computer Vision'],
    githubUrl: 'https://github.com/AnnaAnastasy/Digit-Recognizer-MNIST'
  },
  {
    id: 'mental-health-nlp',
    title: 'Mental Health Sentiment NLP',
    subtitle: '7-Class Text Classification',
    badge: 'NLP & ML',
    category: 'nlp',
    featured: false,
    metric: '7 CLASSES',
    miniStats: { headline: '7 CLASSES', label: 'Multi-Class NLP Early Detection', bars: [72, 85, 64, 90, 78, 88] },
    description: 'NLP and ML pipeline classifying textual data into seven distinct mental health categories.',
    highlights: ['Tokenized large-scale clinical & social text', 'Multi-class precision/recall evaluation', 'Interpretable insights'],
    stack: ['NLP', 'Text Classification', 'Scikit-Learn', 'Python'],
    githubUrl: 'https://github.com/AnnaAnastasy/Sentiment-Analysis-NLP-ML',
    kaggleUrl: 'https://www.kaggle.com/code/annastasy/mental-health-sentiment-analysis-nlp-ml'
  },
  {
    id: 'movie-recommender',
    title: 'Movie Recommendation Engine',
    subtitle: 'Neural Networks & Filtering',
    badge: 'NEURAL NETS',
    category: 'product',
    featured: false,
    metric: 'NEURAL CF',
    miniStats: { headline: 'NEURAL CF', label: 'Hybrid Rating & Embedding Engine', bars: [60, 74, 82, 88, 93, 95] },
    description: 'Personalized movie recommendation system combining neural networks and content-based filtering.',
    highlights: ['Neural embedding layers for user-item affinity', 'Hybrid content + collaborative filtering', 'RMSE & top-N evaluation'],
    stack: ['Neural Networks', 'Recommender Systems', 'Python'],
    githubUrl: 'https://github.com/AnnaAnastasy/Movie-Recommendation-System',
    kaggleUrl: 'https://www.kaggle.com/code/annastasy/movie-magic-data-driven-recommendations/notebook'
  },
  {
    id: 'heart-attack-ml',
    title: 'Heart Attack Risk Prediction',
    subtitle: 'Healthcare EDA & Classification',
    badge: 'HEALTHCARE ML',
    category: 'ml',
    featured: false,
    metric: 'CLINICAL ML',
    miniStats: { headline: 'CLINICAL', label: 'LazyPredict & KNN Risk Stratification', bars: [65, 79, 86, 84, 92, 90] },
    description: 'Healthcare analytics evaluating cardiovascular risk factors through EDA and ML classification.',
    highlights: ['Benchmarked 25+ classifiers via LazyPredict', 'Biomarker correlation heatmaps', 'High-recall patient screening'],
    stack: ['Medical Analysis', 'KNN', 'LazyPredict', 'Python'],
    githubUrl: 'https://github.com/AnnaAnastasy/Heart-Attack-Predictions',
    kaggleUrl: 'https://www.kaggle.com/code/annastasy/heart-attack-eda-and-modeling'
  },
  {
    id: 'consumer-clustering',
    title: 'Consumer Behavior Clustering',
    subtitle: 'K-Means Customer Segmentation',
    badge: 'UNSUPERVISED',
    category: 'analytics',
    featured: false,
    metric: 'K-MEANS',
    miniStats: { headline: 'K-MEANS', label: 'Actionable Marketing Personas', bars: [88, 70, 94, 62, 81, 76] },
    description: 'Segmented consumer purchasing data into behavioral clusters using K-Means for targeted marketing.',
    highlights: ['Elbow Method & Silhouette optimization', 'Actionable marketing personas', 'Cluster visualization maps'],
    stack: ['K-Means', 'Unsupervised ML', 'EDA', 'Seaborn'],
    githubUrl: 'https://github.com/AnnaAnastasy/Consumer-Behavior-Clustering',
    kaggleUrl: 'https://www.kaggle.com/code/annastasy/consumer-behavior-cluster-analysis-kmeans'
  },
  {
    id: 'flood-regression',
    title: 'Flood Risk Regression',
    subtitle: 'Environmental Forecasting (XGBoost)',
    badge: 'REGRESSION',
    category: 'ml',
    featured: false,
    metric: 'XGBOOST',
    miniStats: { headline: 'XGBOOST', label: 'Environmental Flood Risk Modeling', bars: [70, 75, 81, 87, 92, 96] },
    description: 'Predictive regression modeling for flood risk using Linear, Polynomial, SGDRegressor, and XGBoost.',
    highlights: ['Hydrological feature engineering', 'Gradient-boosted ensemble tuning', 'Cross-fold validation'],
    stack: ['XGBoost', 'Regression', 'Scikit-Learn'],
    githubUrl: 'https://github.com/AnnaAnastasy/Regression-Project-Flood-Prediction',
    kaggleUrl: 'https://www.kaggle.com/code/annastasy/ps4e5-regression-with-flood-prediction'
  }
];

module.exports = { PROJECTS };
