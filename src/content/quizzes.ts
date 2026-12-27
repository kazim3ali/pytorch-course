export interface Question {
  question: string
  options: string[]
  /** Index into options. */
  answer: number
  why: string
}

const q = (question: string, options: string[], answer: number, why: string): Question => ({ question, options, answer, why })

export const quizzes: Record<string, Question[]> = {
  'what-is-pytorch': [
    q('What does autograd do?', ['Chooses the best model for your data', 'Works out how each input affected the result', 'Moves tensors to the GPU automatically', 'Downloads datasets'], 1, 'Autograd records your operations and calculates gradients from that record.'),
    q('Do you need a GPU to follow this course?', ['Yes, PyTorch requires one', 'Only for the autograd lesson', 'No, a CPU is enough'], 2, 'PyTorch runs fine on a CPU. GPUs matter once models and datasets get large.'),
    q('In the training loop, what comes straight after scoring the prediction?', ['Trace the gradients back', 'Clear the gradients', 'Load a new model'], 0, 'The loss is the starting point for the backward pass, which finds how each weight should change.'),
  ],
  tensors: [
    q('What dtype does torch.tensor([1, 2, 3]) have?', ['torch.float32', 'torch.int64', 'torch.int32'], 1, 'Whole numbers default to int64. Write 1.0 or call .float() when you need decimals.'),
    q('x has shape (8, 5). What is the shape of x.sum(dim=0)?', ['(8,)', '(1,)', '(8, 5)', '(5,)'], 3, 'The dimension you name disappears, so the 8 goes and the 5 stays.'),
    q('You change a NumPy array after calling torch.from_numpy on it. What happens to the tensor?', ['It changes too', 'It stays the same', 'PyTorch raises an error'], 0, 'They share memory. Use torch.tensor(arr) for an independent copy.'),
    q('A batch of 16 RGB images is 64 pixels high and 48 wide. What shape does PyTorch expect?', ['(16, 64, 48, 3)', '(3, 16, 64, 48)', '(16, 3, 64, 48)'], 2, 'PyTorch image layers use batch, channels, height, width.'),
  ],
  'shapes-and-broadcasting': [
    q('What shape do (5, 1, 4) and (3, 1) broadcast to?', ['They do not match', '(5, 3, 4)', '(5, 1, 4)', '(5, 3, 1)'], 1, 'From the right: 4 with 1 gives 4, 1 with 3 gives 3, and 5 has no partner.'),
    q('An image has shape (height, width, channels). How do you put channels first?', ['x.reshape(c, h, w)', 'x.view(c, h, w)', 'x.permute(2, 0, 1)'], 2, 'reshape and view give the right shape but scramble the pixels. permute really moves the axes.'),
    q('What is the shape of (32, 10) @ (10, 4)?', ['(32, 4)', '(10, 10)', '(32, 10, 4)'], 0, 'The inner sizes match and vanish, leaving the outer ones.'),
    q('What is the shape of a (32, 1) tensor minus a (32,) tensor?', ['(32,)', '(32, 1)', 'It raises an error', '(32, 32)'], 3, 'The second becomes (1, 32), and both stretch. This is a common silent bug in loss calculations.'),
  ],
  autograd: [
    q('You call backward() twice on fresh graphs without clearing. What does .grad hold?', ['The sum of both gradients', 'Only the second gradient', 'The average of the two'], 0, 'backward() adds to .grad, which is why training loops call zero_grad().'),
    q('For y = w × x with x = 5, what is dy/dw?', ['w', '1', '5'], 2, 'Multiplication scales the gradient by the other input, here x = 5.'),
    q('Which is the best choice for making predictions in production?', ['requires_grad=True', 'torch.inference_mode()', 'loss.backward()'], 1, 'It skips recording, which saves memory and time.'),
    q('The gradient of the loss for a weight is −3. Which way should the weight move to lower the loss?', ['Down', 'Up', 'It should not move'], 1, 'Move against the gradient. A negative gradient means that increasing the weight lowers the loss.'),
  ],
  'linear-regression': [
    q('The loss grows on every step. What is the first thing to try?', ['Raise the learning rate', 'Train for longer', 'Lower the learning rate'], 2, 'Growing loss usually means each step overshoots the minimum.'),
    q('Why is the weight update wrapped in torch.no_grad()?', ['The update is not part of the model’s calculation', 'It makes the learning rate smaller', 'It clears the gradients'], 0, 'Recording the update would tangle it into the graph, and PyTorch refuses the in-place change.'),
    q('Why scale the inputs first?', ['PyTorch only accepts numbers below 1', 'So one learning rate suits every parameter', 'To remove noise from the data'], 1, 'Similar input scales give gradients of similar size, so training is stable and faster.'),
    q('The data has noise with a standard deviation of 3. What is the best mean squared error you can expect?', ['0', 'About 3', 'About 9'], 2, 'The average squared noise is its variance, 3² = 9. No line can predict noise.'),
  ],
  'nn-module': [
    q('How many parameters does nn.Linear(10, 5) have?', ['50', '55', '15'], 1, '10 × 5 weights plus 5 biases.'),
    q('You keep layers in a plain Python list on self. What goes wrong?', ['The optimizer never sees their parameters', 'PyTorch raises an error at once', 'The forward pass runs twice'], 0, 'Plain lists are not registered. Use nn.ModuleList.'),
    q('What is the shape of nn.Linear(20, 7) applied to a (32, 20) input?', ['(20, 7)', '(7, 32)', '(32, 7)'], 2, 'The last dimension changes from 20 to 7. The batch dimension is left alone.'),
  ],
  'activations-and-losses': [
    q('What do three linear layers with no activations between them amount to?', ['One linear layer', 'A network that can fit any curve', 'A softmax'], 0, 'A product of matrices is just another matrix.'),
    q('What should a model return when trained with nn.CrossEntropyLoss?', ['Softmax probabilities', 'The predicted class index', 'Raw logits'], 2, 'The loss applies log-softmax itself.'),
    q('An untrained model with 10 classes has a loss of 2.3. Is that suspicious?', ['Yes, it should start near 0', 'No, that is what even guessing gives', 'Yes, it should start near 10'], 1, 'Even guessing gives −ln(1/10) ≈ 2.30.'),
    q('A photo may have several tags at once. Which loss fits?', ['nn.CrossEntropyLoss', 'nn.MSELoss', 'nn.BCEWithLogitsLoss'], 2, 'Each tag is its own yes-or-no question. Cross-entropy would make the tags compete.'),
  ],
  optimizers: [
    q('What does momentum help with most?', ['Reducing the number of parameters', 'Cancelling back-and-forth steps in narrow valleys', 'Preventing overfitting'], 1, 'Opposing steps cancel in the running sum, while consistent ones build up.'),
    q('What does Adam add beyond momentum?', ['A step size adapted to each weight', 'A larger batch', 'Exact second derivatives'], 0, 'It divides by the typical size of each weight’s recent gradients.'),
    q('In what order should these run?', ['step, backward, zero_grad', 'backward, zero_grad, step', 'zero_grad, backward, step'], 2, 'Clear, compute, update. Clearing between backward and step would wipe out the gradients you need.'),
    q('When do you call scheduler.step()?', ['Before optimizer.step()', 'After optimizer.step()', 'Instead of optimizer.step()'], 1, 'Update the weights with the current rate first, and only then move to the next rate.'),
  ],
  'datasets-and-dataloaders': [
    q('What does __getitem__ return?', ['A whole batch', 'The size of the dataset', 'One example'], 2, 'The DataLoader calls it many times and stacks the results into a batch.'),
    q('1,000 examples with batch_size=64 and drop_last=False give how many batches?', ['16', '15', '64'], 0, '15 full batches cover 960 examples, and the last batch holds 40.'),
    q('Which data should you use to work out the normalisation mean?', ['All the data', 'Training data only', 'Test data only'], 1, 'Anything else leaks information from the validation or test set.'),
    q('Which loader should shuffle?', ['Validation', 'Test', 'Training'], 2, 'Shuffling varies the batches the model learns from. Evaluation results do not depend on order.'),
  ],
  'training-loop': [
    q('What does model.eval() do?', ['Stops gradients being recorded', 'Switches layers such as dropout to evaluation behaviour', 'Calculates the accuracy'], 1, 'Gradient recording is separate. Use inference_mode() for that.'),
    q('Which weights should you keep?', ['Those with the lowest validation loss', 'Those with the lowest training loss', 'Those from the last epoch'], 0, 'Validation loss estimates how the model does on data it has not seen.'),
    q('Why copy the state_dict with deepcopy?', ['To move it to the CPU', 'To make the file smaller', 'Because it refers to weights that keep changing'], 2, 'Without a copy, your “best” weights silently become the latest ones.'),
    q('Why multiply the batch loss by len(x) before adding it up?', ['To make the loss larger', 'So that a smaller last batch does not count too much', 'Because the loss is a sum over the batch'], 1, 'The loss is a batch average. Weighting by size gives the true average over the dataset.'),
  ],
  overfitting: [
    q('Training loss falls while validation loss rises. What is happening?', ['Overfitting', 'Underfitting', 'The learning rate is too low'], 0, 'The model is learning details that apply only to the training set.'),
    q('Training and validation accuracy are both 62%. What should you try?', ['More dropout', 'Stronger weight decay', 'A bigger model or a better learning rate'], 2, 'There is no gap, so the model is underfitting. Regularisation would make it worse.'),
    q('What does dropout do in evaluation mode?', ['Drops half the values', 'Nothing', 'Doubles every value'], 1, 'The scaling during training already makes up for the dropped values.'),
    q('Where should random augmentation be applied?', ['Training data only', 'All data', 'Test data only'], 0, 'Evaluation should measure the same fixed images every time.'),
  ],
  'convolutional-networks': [
    q('A 28 × 28 input meets a 3 × 3 kernel with no padding and stride 1. What is the output size?', ['28 × 28', '26 × 26', '25 × 25'], 1, '(28 + 0 − 3) / 1 + 1 = 26.'),
    q('Which settings keep the size unchanged for a 3 × 3 kernel?', ['Padding 0, stride 1', 'Padding 1, stride 2', 'Padding 1, stride 1'], 2, '(n + 2 − 3) + 1 = n.'),
    q('How many weights, without biases, are in nn.Conv2d(3, 16, 3)?', ['432', '144', '48'], 0, '16 filters × 3 channels × 3 × 3 = 432.'),
    q('What is the main benefit of sharing filter weights across the image?', ['Images load faster', 'Far fewer parameters', 'No activation is needed'], 1, 'The count depends on the filter size and channels, not on the size of the image.'),
  ],
  'transfer-learning': [
    q('What does freezing a layer mean?', ['Its parameters get no updates', 'Its output is always zero', 'It is removed from the model'], 0, 'Setting requires_grad = False stops gradients being calculated for it.'),
    q('Why train the new head first while the backbone is frozen?', ['It uses less disk space', 'The head has more parameters', 'Large early gradients could damage the trained weights'], 2, 'A random head produces large errors, which would flow back into the backbone.'),
    q('Results are far worse than expected. What should you check first?', ['That the preprocessing matches the weights', 'The brand of GPU', 'The number of workers'], 0, 'Wrong normalisation gives no error but ruins the features.'),
    q('How should learning rates compare when fine-tuning?', ['The same everywhere', 'Smaller for the trained layers than for the head', 'Larger for the trained layers than for the head'], 1, 'Trained layers need only small corrections.'),
  ],
  'sequences-and-embeddings': [
    q('What is an embedding layer?', ['A table of learnable vectors, one per id', 'A way to compress images', 'A kind of loss function'], 0, 'Looking up an id returns its row, and training adjusts the rows.'),
    q('Why pad sequences?', ['To make training more random', 'To add more vocabulary', 'So a batch forms a rectangle'], 2, 'A tensor cannot have rows of different lengths.'),
    q('What does packing a padded batch achieve?', ['It compresses the file', 'The LSTM stops at each real end', 'It removes unknown words'], 1, 'The final state then reflects the last real token and not the padding.'),
    q('Why are recurrent networks slow on a GPU?', ['Each step must wait for the previous one', 'They have too many parameters', 'They cannot use float32'], 0, 'Time steps cannot run in parallel, unlike attention.'),
  ],
  'attention-and-transformers': [
    q('What do attention weights in one row add up to?', ['The number of tokens', '1', '0'], 1, 'Softmax turns the scores into weights that sum to 1.'),
    q('Why divide by √d?', ['To save memory', 'To make the weights negative', 'To stop softmax becoming too sharp'], 2, 'Large scores push softmax towards 0 and 1, where gradients almost vanish.'),
    q('What does a causal mask hide?', ['Later tokens', 'Earlier tokens', 'Padding only'], 0, 'A generator must not see the tokens it is learning to predict.'),
    q('Why does a transformer need position information?', ['To limit the vocabulary', 'Attention alone ignores order', 'To make the text shorter'], 1, 'Shuffle the tokens and attention gives the same outputs, only shuffled.'),
  ],
  'gpus-and-performance': [
    q('What is wrong with the line x.to("cuda") on its own?', ['It needs a second argument', 'Nothing', 'The result is thrown away'], 2, 'For tensors, .to() returns a new tensor. Write x = x.to("cuda").'),
    q('GPU use sits at 25%. What is the most likely cause?', ['The data arrives too slowly', 'The model is too large', 'The learning rate is too low'], 0, 'A waiting GPU usually points to loading or preprocessing.'),
    q('Why call torch.cuda.synchronize() when timing?', ['It makes the GPU faster', 'GPU calls return before the work is done', 'It clears memory'], 1, 'Without it, you time only how fast Python queues the work.'),
    q('You run out of memory during training. Which change helps while keeping the effective batch size?', ['Gradient accumulation', 'More epochs', 'A higher learning rate'], 0, 'Small batches use less memory, and their gradients add up to the larger batch.'),
  ],
  debugging: [
    q('What does failing to overfit a single batch suggest?', ['You need more data', 'There is a bug in the setup', 'The model is overfitting'], 1, 'Memorising a few examples is easy, so failure points to the code or the learning rate.'),
    q('A parameter’s .grad is None after backward(). Why?', ['The gradient was too large', 'The learning rate is zero', 'It was frozen or not used in the forward pass'], 2, 'None means no gradient was ever calculated for it.'),
    q('The loss suddenly becomes NaN. What is the most common cause?', ['A learning rate that is too high', 'Too many validation examples', 'Using eval mode'], 0, 'Weights blow up, then overflow. Try a rate ten times smaller first.'),
  ],
  'saving-and-deploying': [
    q('What should you normally save?', ['The whole model object', 'The state_dict', 'Only the loss value'], 1, 'It holds just the tensors, so it survives changes to your code better.'),
    q('What do you need besides the weights to resume training properly?', ['The optimizer state', 'The test set', 'The virtual environment'], 0, 'Adam’s running averages are part of the training state.'),
    q('Why does weights_only=True matter?', ['It makes files smaller', 'It speeds up the GPU', 'It stops a file from running code when loaded'], 2, 'Older formats rely on pickle, which can execute code. Never load files you do not trust without it.'),
    q('Which is recommended for new exports in place of TorchScript?', ['torch.export', 'pickle', 'torch.jit.trace'], 0, 'TorchScript is deprecated, and torch.export replaces it.'),
  ],
}
