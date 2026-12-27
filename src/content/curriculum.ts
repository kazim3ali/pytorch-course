export interface Lesson {
  slug: string
  title: string
  summary: string
  minutes: number
  /** What the reader can do afterwards. */
  goals: string[]
}

export interface Module {
  title: string
  blurb: string
  lessons: Lesson[]
}

export const modules: Module[] = [
  {
    title: 'Foundations',
    blurb: 'The data structure, the maths engine, and a first model built by hand.',
    lessons: [
      { slug: 'what-is-pytorch', title: 'What PyTorch is', summary: 'What the library does for you, how to install it, and your first few lines.', minutes: 8, goals: ['Explain what PyTorch adds on top of plain Python', 'Install it and check which device you have', 'Name the five steps every training loop repeats'] },
      { slug: 'tensors', title: 'Tensors', summary: 'Create tensors and read their shape, dtype and device.', minutes: 12, goals: ['Create tensors from data, shapes and other tensors', 'Read shape, dtype and device, and know why each matters', 'Avoid the shared-memory surprise with NumPy'] },
      { slug: 'shapes-and-broadcasting', title: 'Shapes and broadcasting', summary: 'Index, reshape, combine, and predict the shape that comes out.', minutes: 16, goals: ['Tell view, reshape and permute apart', 'Apply the broadcasting rule in your head', 'Predict the shape of a matrix product'] },
      { slug: 'autograd', title: 'Autograd', summary: 'How PyTorch records your maths and works out every gradient.', minutes: 15, goals: ['Follow a gradient backwards through a graph', 'Explain why gradients accumulate', 'Switch recording off when you do not need it'] },
      { slug: 'linear-regression', title: 'Linear regression from scratch', summary: 'Fit a line with nothing but tensors, a loss and gradient descent.', minutes: 18, goals: ['Write the full training loop by hand', 'See what the learning rate really controls', 'Know why inputs should be scaled'] },
    ],
  },
  {
    title: 'Building and training',
    blurb: 'Swap the hand-made parts for the ones PyTorch ships.',
    lessons: [
      { slug: 'nn-module', title: 'Models with nn.Module', summary: 'Package layers and parameters into a model you can reuse.', minutes: 14, goals: ['Write a model class with __init__ and forward', 'Count parameters and check the arithmetic', 'Avoid layers that silently never train'] },
      { slug: 'activations-and-losses', title: 'Activations and losses', summary: 'Why networks need bends, and how to score a prediction.', minutes: 15, goals: ['Explain why stacked linear layers need an activation', 'Match the loss function to the task', 'Pass logits, not probabilities, to cross-entropy'] },
      { slug: 'optimizers', title: 'Optimizers', summary: 'SGD, momentum and Adam, compared on the same landscape.', minutes: 14, goals: ['Describe what momentum and Adam each add', 'Choose a sensible first learning rate', 'Attach a schedule and step it correctly'] },
      { slug: 'datasets-and-dataloaders', title: 'Datasets and DataLoaders', summary: 'Get data off disk and into shuffled batches.', minutes: 13, goals: ['Write a custom Dataset', 'Split data without leaking the test set', 'Choose batch size and worker count'] },
      { slug: 'training-loop', title: 'The complete training loop', summary: 'Train, validate and keep the best model, start to finish.', minutes: 18, goals: ['Write a loop you can reuse in any project', 'Use train and eval modes correctly', 'Report loss and accuracy without bias'] },
    ],
  },
  {
    title: 'Going deeper',
    blurb: 'Generalisation, images, sequences and attention.',
    lessons: [
      { slug: 'overfitting', title: 'Overfitting and regularisation', summary: 'Spot memorisation early and push back with the right tool.', minutes: 15, goals: ['Read a pair of loss curves', 'Use dropout, weight decay and early stopping', 'Know which fix to try first'] },
      { slug: 'convolutional-networks', title: 'Convolutional networks', summary: 'Slide small filters over images and build a classifier.', minutes: 18, goals: ['Compute a convolution by hand', 'Work out output sizes with the formula', 'Build a small CNN for 28 by 28 images'] },
      { slug: 'transfer-learning', title: 'Transfer learning', summary: 'Start from a trained network and adapt it to your own images.', minutes: 13, goals: ['Freeze a backbone and replace its head', 'Fine-tune with two learning rates', 'Match the preprocessing the model expects'] },
      { slug: 'sequences-and-embeddings', title: 'Sequences and embeddings', summary: 'Turn words into vectors and read them in order.', minutes: 16, goals: ['Map tokens to vectors with nn.Embedding', 'Pad and pack sequences of different lengths', 'Explain what an LSTM carries between steps'] },
      { slug: 'attention-and-transformers', title: 'Attention and transformers', summary: 'Build scaled dot-product attention, then a transformer block.', minutes: 22, goals: ['Compute attention weights from queries and keys', 'Mask out future tokens', 'Assemble a working transformer block'] },
    ],
  },
  {
    title: 'In practice',
    blurb: 'Make it fast, make it correct, and get it out of the notebook.',
    lessons: [
      { slug: 'gpus-and-performance', title: 'GPUs and performance', summary: 'Move work to an accelerator and find the real bottleneck.', minutes: 14, goals: ['Write code that runs on any device', 'Use mixed precision and torch.compile', 'Time GPU code honestly'] },
      { slug: 'debugging', title: 'Debugging models', summary: 'A short routine for models that crash, stall or give NaN.', minutes: 14, goals: ['Decode the most common error messages', 'Use the overfit-one-batch test', 'Track down exploding gradients'] },
      { slug: 'saving-and-deploying', title: 'Saving and deploying', summary: 'Checkpoint, export and serve a model you trust.', minutes: 15, goals: ['Save weights and resume training', 'Export with torch.export and ONNX', 'Serve predictions safely'] },
    ],
  },
]

export const lessons = modules.flatMap((m) => m.lessons)
export const lessonBySlug = new Map(lessons.map((l) => [l.slug, l]))

/** Every non-lesson page. Used by the prerender step to give each URL its own HTML file. */
export const staticPages = [
  { path: 'lessons', title: 'Lessons', description: 'Eighteen PyTorch lessons in four modules, from tensors to deployment.' },
  { path: 'demos', title: 'Interactive demos', description: 'Hands-on demos of gradient descent, broadcasting, convolution, attention and more.' },
  { path: 'cheat-sheet', title: 'PyTorch cheat sheet', description: 'The PyTorch calls you look up most, on one page.' },
  { path: 'glossary', title: 'Glossary', description: 'Plain-language definitions of PyTorch and deep learning terms.' },
  { path: 'progress', title: 'Your progress', description: 'Lessons finished and quiz scores, stored only in your browser.' },
  { path: 'about', title: 'About and references', description: 'How this course was made, its sources, and its licence.' },
]
