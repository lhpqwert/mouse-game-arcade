(function (global) {
  const colors = ['#ff5c4d', '#1d9c8b', '#4078d8', '#8d63c7', '#ef8d22', '#e94f86'];
  const soft = ['#ffe7e4', '#e0f5ef', '#e5edff', '#eee7f8', '#fff0d8', '#fde6ef'];
  let id = 0;
  const games = [];

  const add = (slug, title, category, icon, description, levels) => {
    const index = id++ % colors.length;
    games.push({ id, slug, title, category, icon, description, color: colors[index], soft: soft[index], levels });
  };
  const choose = rows => rows.map(row => ({ type: 'choice', prompt: row[0], answer: String(row[1]), options: row.slice(1, 5).map(String), visual: row[5] || '' }));
  const spell = rows => rows.map(row => ({ type: 'spell', prompt: row[1], answer: row[0].toUpperCase(), visual: row[2] || '' }));
  const build = rows => rows.map(row => ({ type: 'build', prompt: row[0], answer: row[1] }));
  const order = rows => rows.map(row => ({ type: 'order', prompt: row[0], items: row.slice(1) }));
  const match = rows => rows.map(row => ({ type: 'match', prompt: row[0], pairs: row.slice(1) }));
  const collect = rows => rows.map(row => ({ type: 'collect', prompt: row[0], options: row[1], answers: row[2] }));
  const memory = rows => rows.map(row => ({ type: 'memory', prompt: row[0], pairs: row.slice(1) }));

  // Vocabulary: 12 games
  add('animal-parade', 'Animal Parade', 'Vocabulary', '🐾', 'Meet pets, farm animals and wild animals.', choose([
    ['Which animal says “meow”?', 'cat', 'dog', 'duck', 'cow', '🐱'],
    ['Which animal has a long trunk?', 'elephant', 'tiger', 'horse', 'rabbit', '🐘'],
    ['Which animal gives us wool?', 'sheep', 'chicken', 'pig', 'goat', '🐑'],
    ['Which animal lives in the ocean?', 'dolphin', 'lion', 'monkey', 'fox', '🐬'],
    ['Which animal can hop with a pouch?', 'kangaroo', 'panda', 'zebra', 'bear', '🦘']
  ]));
  add('food-market', 'Food Market', 'Vocabulary', '🍎', 'Shop for fruit, vegetables and tasty meals.', choose([
    ['Pick the fruit.', 'apple', 'bread', 'cheese', 'rice', '🍎'],
    ['Which food is made from milk?', 'cheese', 'pasta', 'carrot', 'chicken', '🧀'],
    ['Which one is a vegetable?', 'broccoli', 'banana', 'cookie', 'yogurt', '🥦'],
    ['What do we spread on toast?', 'butter', 'soup', 'beans', 'noodles', '🧈'],
    ['Which meal is usually eaten in the morning?', 'breakfast', 'dinner', 'dessert', 'snack', '🥣']
  ]));
  add('around-the-house', 'Around the House', 'Vocabulary', '🏠', 'Name rooms, furniture and useful objects.', choose([
    ['Where do you sleep?', 'bedroom', 'kitchen', 'garage', 'garden', '🛏️'],
    ['Which object keeps food cold?', 'fridge', 'lamp', 'sofa', 'mirror', '🧊'],
    ['Where do you take a shower?', 'bathroom', 'living room', 'hall', 'balcony', '🚿'],
    ['Which object do you sit on?', 'chair', 'shelf', 'clock', 'curtain', '🪑'],
    ['What opens the front door?', 'key', 'pillow', 'plate', 'towel', '🔑']
  ]));
  add('school-bag', 'School Bag', 'Vocabulary', '🎒', 'Find classroom objects and school words.', choose([
    ['What do you write with?', 'pencil', 'ruler', 'book', 'bag', '✏️'],
    ['What removes pencil marks?', 'eraser', 'glue', 'scissors', 'crayon', '🧽'],
    ['Where does a teacher write?', 'board', 'desk', 'door', 'floor', '🧑‍🏫'],
    ['Which tool measures length?', 'ruler', 'marker', 'notebook', 'folder', '📏'],
    ['Where do you borrow books?', 'library', 'canteen', 'playground', 'office', '📚']
  ]));
  add('dress-for-weather', 'Dress for Weather', 'Vocabulary', '🧥', 'Choose clothes for every kind of day.', choose([
    ['What do you wear on your feet?', 'shoes', 'hat', 'gloves', 'scarf', '👟'],
    ['What keeps you dry in rain?', 'raincoat', 'shorts', 'sandals', 'T-shirt', '🌧️'],
    ['What keeps your hands warm?', 'gloves', 'boots', 'belt', 'cap', '🧤'],
    ['What do you wear for swimming?', 'swimsuit', 'sweater', 'jacket', 'jeans', '🏊'],
    ['What protects your eyes from bright sun?', 'sunglasses', 'socks', 'tie', 'skirt', '😎']
  ]));
  add('weather-watch', 'Weather Watch', 'Vocabulary', '⛅', 'Learn weather words and forecasts.', choose([
    ['The sun is bright. It is…', 'sunny', 'foggy', 'stormy', 'snowy', '☀️'],
    ['Water is falling from clouds. It is…', 'rainy', 'windy', 'dry', 'hot', '🌧️'],
    ['You cannot see far. It is…', 'foggy', 'clear', 'warm', 'icy', '🌫️'],
    ['Leaves are blowing around. It is…', 'windy', 'cloudy', 'sunny', 'wet', '💨'],
    ['Thunder and lightning mean a…', 'storm', 'breeze', 'rainbow', 'frost', '⛈️']
  ]));
  add('body-builder', 'Body Builder', 'Vocabulary', '🖐️', 'Point out body parts and what they do.', choose([
    ['What do you see with?', 'eyes', 'ears', 'nose', 'hands', '👀'],
    ['What do you hear with?', 'ears', 'feet', 'teeth', 'hair', '👂'],
    ['What helps you smell?', 'nose', 'mouth', 'arm', 'neck', '👃'],
    ['What do you clap with?', 'hands', 'knees', 'shoulders', 'toes', '👏'],
    ['What bends in the middle of your leg?', 'knee', 'elbow', 'wrist', 'chin', '🦵']
  ]));
  add('on-the-move', 'On the Move', 'Vocabulary', '🚲', 'Travel by land, sea and air.', choose([
    ['Which vehicle has two wheels?', 'bicycle', 'bus', 'train', 'boat', '🚲'],
    ['Which vehicle flies?', 'airplane', 'subway', 'taxi', 'ship', '✈️'],
    ['Which vehicle travels on tracks?', 'train', 'scooter', 'van', 'ferry', '🚆'],
    ['Which vehicle travels across water?', 'boat', 'truck', 'tram', 'motorbike', '⛵'],
    ['Which vehicle takes sick people to hospital?', 'ambulance', 'tractor', 'coach', 'helicopter', '🚑']
  ]));
  add('nature-trail', 'Nature Trail', 'Vocabulary', '🌿', 'Explore plants, landscapes and the outdoors.', choose([
    ['Which part of a tree grows underground?', 'roots', 'leaves', 'branches', 'flowers', '🌳'],
    ['A small river is a…', 'stream', 'hill', 'field', 'cave', '🏞️'],
    ['Land surrounded by water is an…', 'island', 'forest', 'desert', 'valley', '🏝️'],
    ['Where is it very dry and sandy?', 'desert', 'jungle', 'lake', 'waterfall', '🏜️'],
    ['What appears after rain and sunshine?', 'rainbow', 'thunder', 'shadow', 'snowflake', '🌈']
  ]));
  add('job-match', 'Job Match', 'Vocabulary', '🧑‍🚒', 'Match people with the work they do.', match([
    ['Match each worker to the job.', ['doctor', 'helps sick people'], ['chef', 'cooks meals'], ['teacher', 'helps students learn']],
    ['Match each worker to the place.', ['pilot', 'airplane'], ['farmer', 'farm'], ['librarian', 'library']],
    ['Match each worker to the tool.', ['artist', 'paintbrush'], ['builder', 'hammer'], ['photographer', 'camera']],
    ['Match each worker to the service.', ['firefighter', 'puts out fires'], ['dentist', 'checks teeth'], ['mechanic', 'repairs cars']],
    ['Match each worker to the product.', ['baker', 'bread'], ['writer', 'book'], ['tailor', 'clothes']]
  ]));
  add('color-lab', 'Color Lab', 'Vocabulary', '🎨', 'Mix, match and name colorful words.', choose([
    ['What color is a ripe banana?', 'yellow', 'purple', 'blue', 'pink', '🍌'],
    ['Red and blue make…', 'purple', 'green', 'orange', 'brown', '🔴 + 🔵'],
    ['What color are most leaves?', 'green', 'gray', 'red', 'white', '🍃'],
    ['Black and white make…', 'gray', 'gold', 'navy', 'beige', '⚫ + ⚪'],
    ['Which color sounds like a fruit?', 'orange', 'violet', 'silver', 'black', '🍊']
  ]));
  add('shape-shop', 'Shape Shop', 'Vocabulary', '🔷', 'Recognize shapes and their features.', choose([
    ['Which shape has three sides?', 'triangle', 'square', 'circle', 'rectangle', '🔺'],
    ['Which shape has no corners?', 'circle', 'diamond', 'pentagon', 'square', '⚪'],
    ['Which shape has four equal sides?', 'square', 'oval', 'triangle', 'semicircle', '⬜'],
    ['Which shape has five sides?', 'pentagon', 'hexagon', 'rectangle', 'star', '⬟'],
    ['A stop sign is usually an…', 'octagon', 'oval', 'triangle', 'diamond', '🛑']
  ]));

  // Spelling: 10 games
  add('spell-animals', 'Spell the Animals', 'Spelling', '🐶', 'Build animal names one letter at a time.', spell([
    ['CAT', 'Spell the pet that says meow.', '🐱'], ['FROG', 'Spell the animal that jumps by a pond.', '🐸'], ['HORSE', 'Spell the farm animal people can ride.', '🐴'], ['TIGER', 'Spell the striped wild cat.', '🐯'], ['RABBIT', 'Spell the animal with long ears.', '🐰']
  ]));
  add('spell-food', 'Spell the Food', 'Spelling', '🍓', 'Click letters to spell delicious foods.', spell([
    ['RICE', 'Spell this grain.', '🍚'], ['PIZZA', 'Spell this round cheesy food.', '🍕'], ['APPLE', 'Spell this crunchy fruit.', '🍎'], ['BREAD', 'Spell this bakery food.', '🍞'], ['CARROT', 'Spell this orange vegetable.', '🥕']
  ]));
  add('spell-school', 'Spell at School', 'Spelling', '✏️', 'Build useful classroom words.', spell([
    ['PEN', 'A small tool filled with ink.', '🖊️'], ['BOOK', 'You read it.', '📘'], ['DESK', 'A table for schoolwork.', '🪑'], ['RULER', 'It measures a straight line.', '📏'], ['PENCIL', 'You write and draw with it.', '✏️']
  ]));
  add('spell-places', 'Spell the Places', 'Spelling', '🏙️', 'Build the names of familiar places.', spell([
    ['PARK', 'A green place to play.', '🌳'], ['SHOP', 'A place to buy things.', '🛍️'], ['BEACH', 'A sandy place by the sea.', '🏖️'], ['SCHOOL', 'A place to learn.', '🏫'], ['MARKET', 'A place with many sellers.', '🏪']
  ]));
  add('missing-letters', 'Missing Letters', 'Spelling', '🔤', 'Find the letters that complete each word.', choose([
    ['C _ T', 'A', 'E', 'I', 'O', '🐱'], ['D O _', 'G', 'T', 'P', 'B', '🐶'], ['F I _ H', 'S', 'C', 'R', 'N', '🐟'], ['B I R _', 'D', 'T', 'K', 'G', '🐦'], ['H O U _ E', 'S', 'C', 'M', 'R', '🏠']
  ]));
  add('rhyming-pairs', 'Rhyming Pairs', 'Spelling', '🎵', 'Match words that end with the same sound.', match([
    ['Match the rhyming words.', ['cat', 'hat'], ['sun', 'run'], ['log', 'frog']],
    ['Match the rhyming words.', ['bee', 'tree'], ['cake', 'snake'], ['light', 'kite']],
    ['Match the rhyming words.', ['moon', 'spoon'], ['star', 'car'], ['chair', 'bear']],
    ['Match the rhyming words.', ['blue', 'shoe'], ['king', 'ring'], ['fox', 'box']],
    ['Match the rhyming words.', ['mouse', 'house'], ['goat', 'boat'], ['pen', 'hen']]
  ]));
  add('word-families', 'Word Families', 'Spelling', '🏡', 'Collect words with the same ending sound.', collect([
    ['Choose all the -at words.', ['cat', 'hat', 'dog', 'bat', 'sun', 'mat'], ['cat', 'hat', 'bat', 'mat']],
    ['Choose all the -op words.', ['hop', 'top', 'cup', 'mop', 'map', 'shop'], ['hop', 'top', 'mop', 'shop']],
    ['Choose all the -ig words.', ['pig', 'dig', 'bag', 'wig', 'fig', 'dog'], ['pig', 'dig', 'wig', 'fig']],
    ['Choose all the -ake words.', ['cake', 'lake', 'bike', 'snake', 'make', 'duck'], ['cake', 'lake', 'snake', 'make']],
    ['Choose all the -ight words.', ['light', 'night', 'right', 'rain', 'bright', 'road'], ['light', 'night', 'right', 'bright']]
  ]));
  add('silent-letter', 'Silent Letter', 'Spelling', '🤫', 'Spot letters that stay quiet.', choose([
    ['Which letter is silent in KNEE?', 'K', 'N', 'E', 'none'],
    ['Which letter is silent in LAMB?', 'B', 'L', 'A', 'M'],
    ['Which letter is silent in WRITE?', 'W', 'R', 'T', 'E'],
    ['Which letter is silent in CASTLE?', 'T', 'C', 'S', 'L'],
    ['Which letter is silent in NIGHT?', 'G', 'N', 'H', 'T']
  ]));
  add('double-letter', 'Double Letter', 'Spelling', '✌️', 'Choose the correct double-letter spelling.', choose([
    ['Which spelling is correct?', 'apple', 'aple', 'appple', 'appel'],
    ['Which spelling is correct?', 'rabbit', 'rabit', 'rabbitt', 'rabbet'],
    ['Which spelling is correct?', 'happy', 'hapy', 'happi', 'happpy'],
    ['Which spelling is correct?', 'letter', 'leter', 'lettar', 'lettter'],
    ['Which spelling is correct?', 'summer', 'sumer', 'summir', 'summmer']
  ]));
  add('alphabet-order', 'Alphabet Order', 'Spelling', '🔠', 'Click letters or words in ABC order.', order([
    ['Click the letters in alphabet order.', 'A', 'B', 'C', 'D'],
    ['Click the letters in alphabet order.', 'F', 'G', 'H', 'I'],
    ['Click the words in dictionary order.', 'apple', 'ball', 'cat', 'dog'],
    ['Click the words in dictionary order.', 'fish', 'goat', 'horse', 'lion'],
    ['Click the words in dictionary order.', 'rain', 'snow', 'sun', 'wind']
  ]));

  // Grammar: 12 games
  add('a-or-an', 'A or An?', 'Grammar', '🍎', 'Choose the right article for each noun.', choose([
    ['___ apple', 'an', 'a', 'the', 'some'], ['___ banana', 'a', 'an', 'any', 'are'], ['___ elephant', 'an', 'a', 'one', 'is'], ['___ umbrella', 'an', 'a', 'some', 'the'], ['___ teacher', 'a', 'an', 'any', 'am']
  ]));
  add('one-or-many', 'One or Many', 'Grammar', '🐱🐱', 'Match singular nouns with their plurals.', match([
    ['Match one with many.', ['cat', 'cats'], ['book', 'books'], ['tree', 'trees']],
    ['Match one with many.', ['bus', 'buses'], ['box', 'boxes'], ['dish', 'dishes']],
    ['Match one with many.', ['baby', 'babies'], ['city', 'cities'], ['story', 'stories']],
    ['Match one with many.', ['child', 'children'], ['mouse', 'mice'], ['foot', 'feet']],
    ['Match one with many.', ['leaf', 'leaves'], ['knife', 'knives'], ['wolf', 'wolves']]
  ]));
  add('pronoun-power', 'Pronoun Power', 'Grammar', '👤', 'Replace names and nouns with pronouns.', choose([
    ['Mia is my friend. ___ is kind.', 'She', 'He', 'It', 'They'],
    ['Tom has a bike. ___ rides it daily.', 'He', 'She', 'We', 'It'],
    ['The dog is hungry. ___ wants food.', 'It', 'They', 'You', 'We'],
    ['Sam and I are a team. ___ work together.', 'We', 'They', 'He', 'She'],
    ['The children are outside. ___ are playing.', 'They', 'We', 'It', 'He']
  ]));
  add('verb-time', 'Verb Time', 'Grammar', '⏰', 'Choose verbs for now, yesterday and tomorrow.', choose([
    ['Every day, I ___ to school.', 'walk', 'walked', 'walking', 'walks'],
    ['Yesterday, we ___ football.', 'played', 'play', 'plays', 'playing'],
    ['Right now, she is ___.', 'reading', 'read', 'reads', 'reader'],
    ['Tomorrow, they will ___.', 'travel', 'traveled', 'travels', 'traveling'],
    ['Last night, he ___ dinner.', 'cooked', 'cook', 'cooks', 'cooking']
  ]));
  add('is-are', 'Is or Are?', 'Grammar', '⚖️', 'Make subjects and verbs agree.', choose([
    ['The cat ___ sleeping.', 'is', 'are', 'am', 'be'], ['The dogs ___ running.', 'are', 'is', 'am', 'was'], ['My shoes ___ blue.', 'are', 'is', 'am', 'be'], ['This book ___ funny.', 'is', 'are', 'am', 'were'], ['Lily and Ben ___ friends.', 'are', 'is', 'am', 'was']
  ]));
  add('preposition-place', 'Where Is It?', 'Grammar', '📍', 'Use prepositions to describe position.', choose([
    ['The cat is ___ the box.', 'in', 'on', 'under', 'between', '📦🐱'],
    ['The book is ___ the table.', 'on', 'in', 'behind', 'between', '📘'],
    ['The shoes are ___ the bed.', 'under', 'above', 'in front of', 'on', '👟'],
    ['The tree is ___ the house.', 'beside', 'inside', 'on', 'under', '🌳🏠'],
    ['The ball is ___ the two boxes.', 'between', 'behind', 'above', 'in', '📦⚽📦']
  ]));
  add('adjective-match', 'Adjective Match', 'Grammar', '✨', 'Match describing words with their opposites.', match([
    ['Match the opposite adjectives.', ['big', 'small'], ['hot', 'cold'], ['fast', 'slow']],
    ['Match the opposite adjectives.', ['happy', 'sad'], ['clean', 'dirty'], ['easy', 'difficult']],
    ['Match the opposite adjectives.', ['tall', 'short'], ['old', 'young'], ['light', 'heavy']],
    ['Match the opposite adjectives.', ['loud', 'quiet'], ['soft', 'hard'], ['wet', 'dry']],
    ['Match the opposite adjectives.', ['full', 'empty'], ['early', 'late'], ['bright', 'dark']]
  ]));
  add('opposite-match', 'Opposite Match', 'Grammar', '↔️', 'Connect action and direction opposites.', match([
    ['Match the opposite words.', ['up', 'down'], ['left', 'right'], ['inside', 'outside']],
    ['Match the opposite words.', ['open', 'close'], ['start', 'finish'], ['give', 'take']],
    ['Match the opposite words.', ['buy', 'sell'], ['push', 'pull'], ['come', 'go']],
    ['Match the opposite words.', ['laugh', 'cry'], ['remember', 'forget'], ['win', 'lose']],
    ['Match the opposite words.', ['always', 'never'], ['before', 'after'], ['near', 'far']]
  ]));
  add('sentence-builder', 'Sentence Builder', 'Grammar', '🧱', 'Put words in the correct sentence order.', build([
    ['Build a sentence.', 'I like apples'], ['Build a sentence.', 'The dog is sleeping'], ['Build a sentence.', 'We play after school'], ['Build a sentence.', 'My sister reads books'], ['Build a sentence.', 'They are cooking dinner']
  ]));
  add('question-builder', 'Question Builder', 'Grammar', '❓', 'Arrange words to make complete questions.', build([
    ['Build a question.', 'What is your name'], ['Build a question.', 'Where do you live'], ['Build a question.', 'Do you like music'], ['Build a question.', 'Can she swim'], ['Build a question.', 'When does school start']
  ]));
  add('contraction-match', 'Contraction Match', 'Grammar', '🧲', 'Connect full forms with short forms.', match([
    ['Match each contraction.', ['I am', "I'm"], ['you are', "you're"], ['we are', "we're"]],
    ['Match each contraction.', ['he is', "he's"], ['she is', "she's"], ['it is', "it's"]],
    ['Match each contraction.', ['do not', "don't"], ['cannot', "can't"], ['will not', "won't"]],
    ['Match each contraction.', ['did not', "didn't"], ['is not', "isn't"], ['are not', "aren't"]],
    ['Match each contraction.', ['I will', "I'll"], ['we will', "we'll"], ['they will', "they'll"]]
  ]));
  add('capital-letter', 'Capital Letter', 'Grammar', 'A', 'Choose the sentence with correct capitals.', choose([
    ['Which sentence is correct?', 'My name is Eva.', 'my name is Eva.', 'My name is eva.', 'my Name is eva.'],
    ['Which sentence is correct?', 'We visit London.', 'we visit london.', 'We visit london.', 'we Visit London.'],
    ['Which sentence is correct?', 'Monday is busy.', 'monday is busy.', 'Monday Is busy.', 'monday Is Busy.'],
    ['Which sentence is correct?', 'I like English.', 'i like english.', 'I like english.', 'i Like English.'],
    ['Which sentence is correct?', 'Mr Brown is here.', 'mr brown is here.', 'Mr brown is here.', 'mr Brown Is here.']
  ]));

  // Reading: 12 games
  add('tiny-riddles', 'Tiny Riddles', 'Reading', '💡', 'Read each clue and solve the riddle.', choose([
    ['I have hands but cannot clap. What am I?', 'clock', 'robot', 'tree', 'chair', '🕰️'],
    ['I have pages but I am not a tree. What am I?', 'book', 'window', 'phone', 'map', '📖'],
    ['I get wetter as I dry you. What am I?', 'towel', 'rain', 'soap', 'river', '🧺'],
    ['I have teeth but cannot bite. What am I?', 'comb', 'dog', 'zipper', 'fork', '🪮'],
    ['I go up when rain comes down. What am I?', 'umbrella', 'cloud', 'kite', 'balloon', '☂️']
  ]));
  add('sign-detective', 'Sign Detective', 'Reading', '🪧', 'Understand short signs in everyday places.', choose([
    ['“NO ENTRY” means…', 'Do not go in.', 'Come inside.', 'Buy a ticket.', 'Wait here.'],
    ['“WET FLOOR” tells you to…', 'walk carefully', 'run quickly', 'sit down', 'take off shoes'],
    ['“PUSH” on a door means…', 'move it away from you', 'pull it toward you', 'lock it', 'knock twice'],
    ['“SOLD OUT” means…', 'none are left', 'it is free', 'pay later', 'the shop is closed'],
    ['“KEEP QUIET” means…', 'make little noise', 'sing loudly', 'open the door', 'stand up']
  ]));
  add('true-or-false', 'True or False', 'Reading', '✅', 'Read simple facts and decide if they are true.', choose([
    ['Birds have feathers.', 'True', 'False', 'Sometimes', 'Unknown'],
    ['Fish live in trees.', 'False', 'True', 'Sometimes', 'Unknown'],
    ['Ice is frozen water.', 'True', 'False', 'Sometimes', 'Unknown'],
    ['There are ten days in a week.', 'False', 'True', 'Sometimes', 'Unknown'],
    ['Plants need light to grow.', 'True', 'False', 'Sometimes', 'Unknown']
  ]));
  add('story-steps', 'Story Steps', 'Reading', '📚', 'Put short events in a sensible order.', order([
    ['Put the morning steps in order.', 'Wake up', 'Brush teeth', 'Eat breakfast', 'Go to school'],
    ['Put the plant steps in order.', 'Plant a seed', 'Water the soil', 'A sprout appears', 'A flower opens'],
    ['Put the snack steps in order.', 'Wash the apple', 'Cut the apple', 'Put it on a plate', 'Eat it'],
    ['Put the trip steps in order.', 'Pack a bag', 'Leave home', 'Ride the train', 'Arrive at the hotel'],
    ['Put the letter steps in order.', 'Write a letter', 'Put it in an envelope', 'Add a stamp', 'Post it']
  ]));
  add('who-said-it', 'Who Said It?', 'Reading', '💬', 'Read a sentence and identify the speaker.', choose([
    ['“Please open your books.”', 'teacher', 'chef', 'pilot', 'dentist'],
    ['“Your meal is ready.”', 'chef', 'mechanic', 'doctor', 'farmer'],
    ['“Your teeth look healthy.”', 'dentist', 'driver', 'artist', 'baker'],
    ['“The train leaves at nine.”', 'station worker', 'lifeguard', 'vet', 'tailor'],
    ['“I will put out the fire.”', 'firefighter', 'musician', 'cashier', 'writer']
  ]));
  add('read-and-find', 'Read and Find', 'Reading', '🔎', 'Find the detail hidden in each tiny text.', choose([
    ['Mia has a red kite. What color is it?', 'red', 'blue', 'green', 'yellow'],
    ['Ben feeds his cat at seven. What pet does he have?', 'cat', 'dog', 'fish', 'bird'],
    ['The bus stops beside the bank. Where does it stop?', 'beside the bank', 'at school', 'behind the park', 'near the lake'],
    ['Anna buys three oranges. How many?', 'three', 'two', 'four', 'five'],
    ['Leo wears boots because it is raining. Why boots?', 'It is raining.', 'It is hot.', 'He is swimming.', 'He is indoors.']
  ]));
  add('best-title', 'Best Title', 'Reading', '📰', 'Pick the best title for a short passage.', choose([
    ['Sam kicks a ball with his friends after school.', 'Football Fun', 'A Rainy Day', 'At the Library', 'Making Soup'],
    ['Bees visit flowers and carry pollen.', 'Busy Bees', 'Fast Cars', 'Winter Snow', 'My New Shoes'],
    ['Lily mixes flour, eggs and milk, then bakes them.', 'Baking a Cake', 'Planting Seeds', 'A Bus Ride', 'Cleaning a Room'],
    ['A tiny seed grows roots, a stem and green leaves.', 'A Growing Plant', 'A Lost Key', 'The Blue Ocean', 'A Loud Band'],
    ['Max packs a tent and sleeps under the stars.', 'Camping Night', 'School Lunch', 'A City Shop', 'Morning Traffic']
  ]));
  add('cause-and-effect', 'Cause & Effect', 'Reading', '🔗', 'Match what happened with why it happened.', match([
    ['Match each cause to its effect.', ['It rained.', 'The ground got wet.'], ['The bell rang.', 'Class began.'], ['She was hungry.', 'She ate lunch.']],
    ['Match each cause to its effect.', ['The sun set.', 'It became dark.'], ['He studied.', 'He passed the test.'], ['The glass fell.', 'It broke.']],
    ['Match each cause to its effect.', ['It snowed.', 'School closed.'], ['I felt cold.', 'I put on a coat.'], ['The alarm rang.', 'I woke up.']],
    ['Match each cause to its effect.', ['She watered it.', 'The plant grew.'], ['The dog barked.', 'The baby woke.'], ['The wind blew.', 'The kite rose.']],
    ['Match each cause to its effect.', ['We missed the bus.', 'We were late.'], ['He practiced.', 'He played well.'], ['The power stopped.', 'The lights went out.']]
  ]));
  add('follow-instructions', 'Follow Instructions', 'Reading', '🧭', 'Read carefully and click exactly what is asked.', collect([
    ['Choose the two blue things.', ['blue sky', 'red apple', 'blue whale', 'green leaf', 'yellow sun'], ['blue sky', 'blue whale']],
    ['Choose the animals that can fly.', ['eagle', 'horse', 'butterfly', 'cow', 'sparrow'], ['eagle', 'butterfly', 'sparrow']],
    ['Choose the words with five letters.', ['apple', 'cat', 'house', 'book', 'green'], ['apple', 'house', 'green']],
    ['Choose things found in a kitchen.', ['oven', 'pillow', 'plate', 'fridge', 'pencil'], ['oven', 'plate', 'fridge']],
    ['Choose actions you do quietly.', ['whisper', 'shout', 'tiptoe', 'scream', 'read'], ['whisper', 'tiptoe', 'read']]
  ]));
  add('fact-or-opinion', 'Fact or Opinion', 'Reading', '🧠', 'Tell checkable facts from personal opinions.', choose([
    ['The Earth moves around the Sun.', 'Fact', 'Opinion', 'Question', 'Command'],
    ['Chocolate ice cream is the best.', 'Opinion', 'Fact', 'Question', 'Command'],
    ['A triangle has three sides.', 'Fact', 'Opinion', 'Question', 'Command'],
    ['Summer is more fun than winter.', 'Opinion', 'Fact', 'Question', 'Command'],
    ['Water freezes at 0°C.', 'Fact', 'Opinion', 'Question', 'Command']
  ]));
  add('feelings-reader', 'Feelings Reader', 'Reading', '😊', 'Read situations and understand feelings.', choose([
    ['Nora got a birthday gift. She feels…', 'happy', 'angry', 'bored', 'worried', '🎁'],
    ['Kai cannot find his puppy. He feels…', 'worried', 'proud', 'excited', 'calm', '🐕'],
    ['A loud noise came from the dark room. Mia feels…', 'scared', 'sleepy', 'hungry', 'cheerful', '🌙'],
    ['Leo finished a difficult puzzle. He feels…', 'proud', 'lonely', 'nervous', 'sad', '🧩'],
    ['Ava waited for hours with nothing to do. She feels…', 'bored', 'surprised', 'brave', 'excited', '⌛']
  ]));
  add('mini-mysteries', 'Mini Mysteries', 'Reading', '🕵️', 'Use tiny clues to solve simple mysteries.', choose([
    ['Wet footprints lead from the bathroom. What made them?', 'wet feet', 'a pencil', 'sunlight', 'a book'],
    ['Crumbs are beside the empty cookie jar. Who was here?', 'a cookie eater', 'a painter', 'a swimmer', 'a gardener'],
    ['The plants are bent and leaves are flying. What happened?', 'strong wind', 'heavy snow', 'bright sun', 'quiet music'],
    ['A carrot has tiny bite marks. Which pet visited?', 'rabbit', 'fish', 'turtle', 'parrot'],
    ['The snowman is smaller and a puddle is nearby. Why?', 'It became warm.', 'It became colder.', 'It snowed more.', 'It got dark.']
  ]));

  // Word power: 8 games
  add('synonym-switch', 'Synonym Switch', 'Word Power', '🔁', 'Match words that have similar meanings.', match([
    ['Match words with similar meanings.', ['big', 'large'], ['small', 'tiny'], ['quick', 'fast']],
    ['Match words with similar meanings.', ['happy', 'glad'], ['smart', 'clever'], ['quiet', 'silent']],
    ['Match words with similar meanings.', ['begin', 'start'], ['finish', 'end'], ['speak', 'talk']],
    ['Match words with similar meanings.', ['gift', 'present'], ['road', 'street'], ['child', 'kid']],
    ['Match words with similar meanings.', ['angry', 'mad'], ['pretty', 'beautiful'], ['easy', 'simple']]
  ]));
  add('compound-factory', 'Compound Factory', 'Word Power', '🏭', 'Join two small words to make one new word.', match([
    ['Build compound words.', ['sun', 'flower'], ['rain', 'bow'], ['foot', 'ball']],
    ['Build compound words.', ['tooth', 'brush'], ['bed', 'room'], ['class', 'room']],
    ['Build compound words.', ['snow', 'man'], ['cup', 'cake'], ['star', 'fish']],
    ['Build compound words.', ['play', 'ground'], ['book', 'case'], ['door', 'bell']],
    ['Build compound words.', ['butter', 'fly'], ['fire', 'fighter'], ['news', 'paper']]
  ]));
  add('syllable-count', 'Syllable Count', 'Word Power', '👏', 'Count the beats in each spoken word.', choose([
    ['How many syllables in “cat”?', '1', '2', '3', '4'],
    ['How many syllables in “apple”?', '2', '1', '3', '4'],
    ['How many syllables in “banana”?', '3', '1', '2', '4'],
    ['How many syllables in “computer”?', '3', '2', '4', '5'],
    ['How many syllables in “elephant”?', '3', '1', '2', '4']
  ]));
  add('prefix-power', 'Prefix Power', 'Word Power', '➕', 'See how prefixes change word meanings.', choose([
    ['Add un- to “happy”.', 'unhappy', 'rehappy', 'dishappy', 'prehappy'],
    ['Add re- to “write”.', 'rewrite', 'unwrite', 'prewrite', 'miswrite'],
    ['Add dis- to “agree”.', 'disagree', 'unagree', 'reagree', 'preagree'],
    ['Add pre- to “view”.', 'preview', 'unview', 'review', 'misview'],
    ['Add mis- to “spell”.', 'misspell', 'unspell', 'prespell', 'respell']
  ]));
  add('suffix-studio', 'Suffix Studio', 'Word Power', '🧩', 'Add endings to create new words.', choose([
    ['Teach + -er =', 'teacher', 'teachful', 'teachingly', 'teachness'],
    ['Care + -ful =', 'careful', 'carer', 'carely', 'careness'],
    ['Quick + -ly =', 'quickly', 'quicker', 'quickful', 'quickness'],
    ['Kind + -ness =', 'kindness', 'kindlyer', 'kindful', 'kinding'],
    ['Play + -ful =', 'playful', 'playness', 'playly', 'playment']
  ]));
  add('category-catch', 'Category Catch', 'Word Power', '🧺', 'Collect every word in the named category.', collect([
    ['Choose all the animals.', ['tiger', 'table', 'rabbit', 'pencil', 'whale', 'window'], ['tiger', 'rabbit', 'whale']],
    ['Choose all the foods.', ['bread', 'shirt', 'rice', 'train', 'cheese', 'cloud'], ['bread', 'rice', 'cheese']],
    ['Choose all the places.', ['park', 'happy', 'school', 'market', 'green', 'jump'], ['park', 'school', 'market']],
    ['Choose all the actions.', ['run', 'soft', 'sing', 'yellow', 'write', 'chair'], ['run', 'sing', 'write']],
    ['Choose all the describing words.', ['bright', 'apple', 'quiet', 'swim', 'tiny', 'bus'], ['bright', 'quiet', 'tiny']]
  ]));
  add('odd-word-out', 'Odd Word Out', 'Word Power', '👀', 'Find the word that does not belong.', choose([
    ['Which word does not belong?', 'carrot', 'apple', 'banana', 'orange'],
    ['Which word does not belong?', 'train', 'shirt', 'jacket', 'scarf'],
    ['Which word does not belong?', 'kitchen', 'lion', 'tiger', 'bear'],
    ['Which word does not belong?', 'sleep', 'red', 'blue', 'green'],
    ['Which word does not belong?', 'doctor', 'table', 'chair', 'sofa']
  ]));
  add('homophone-hunt', 'Homophone Hunt', 'Word Power', '👂', 'Flip cards and remember words that sound alike.', memory([
    ['Match the words that sound alike.', ['sun', 'son'], ['sea', 'see'], ['one', 'won']],
    ['Match the words that sound alike.', ['blue', 'blew'], ['right', 'write'], ['pair', 'pear']],
    ['Match the words that sound alike.', ['be', 'bee'], ['night', 'knight'], ['flower', 'flour']],
    ['Match the words that sound alike.', ['hole', 'whole'], ['hear', 'here'], ['meet', 'meat']],
    ['Match the words that sound alike.', ['tail', 'tale'], ['week', 'weak'], ['road', 'rode']]
  ]));

  // Everyday English: 6 games
  add('greeting-time', 'Greeting Time', 'Everyday English', '👋', 'Choose a greeting for each moment.', choose([
    ['You meet your friend at 8 a.m.', 'Good morning!', 'Good night!', 'Goodbye!', 'See you yesterday!'],
    ['You meet your teacher at 2 p.m.', 'Good afternoon!', 'Good night!', 'Welcome home!', 'Sweet dreams!'],
    ['You leave a friend.', 'Goodbye!', 'Hello!', 'Good morning!', 'Welcome!'],
    ['Someone says, “How are you?”', "I'm fine, thanks.", 'My name is table.', 'At five o’clock.', 'It is blue.'],
    ['A guest arrives at your home.', 'Welcome!', 'Goodbye!', 'Be quiet!', 'Never mind!']
  ]));
  add('polite-words', 'Polite Words', 'Everyday English', '🙏', 'Use kind words in everyday situations.', choose([
    ['You ask for water.', 'Please may I have some water?', 'Give me water.', 'Water now!', 'You get water.'],
    ['Someone gives you a gift.', 'Thank you!', 'Be quiet!', 'Hurry up!', 'Never!'],
    ['You step on someone’s foot.', "I'm sorry.", 'You are welcome.', 'Good luck.', 'Of course.'],
    ['Someone says “Thank you.”', "You're welcome.", 'Excuse me.', 'Good night.', 'Help me.'],
    ['You need to pass through a crowd.', 'Excuse me.', 'No, thanks.', 'Well done.', 'Here you are.']
  ]));
  add('calendar-quest', 'Calendar Quest', 'Everyday English', '📅', 'Learn days, months and seasons.', choose([
    ['What day comes after Monday?', 'Tuesday', 'Sunday', 'Friday', 'Wednesday'],
    ['What month comes after June?', 'July', 'May', 'August', 'January'],
    ['Which month begins the year?', 'January', 'December', 'March', 'June'],
    ['Which season comes after spring?', 'summer', 'winter', 'autumn', 'spring'],
    ['How many days are in a week?', '7', '5', '10', '12']
  ]));
  add('clock-talk', 'Clock Talk', 'Everyday English', '🕒', 'Read useful clock times in English.', choose([
    ['3:00 is…', "three o'clock", 'half past three', 'quarter to three', 'quarter past three', '🕒'],
    ['6:30 is…', 'half past six', "six o'clock", 'quarter past six', 'half past five', '🕡'],
    ['9:15 is…', 'quarter past nine', 'quarter to nine', 'half past nine', "nine o'clock", '🕘'],
    ['11:45 is…', 'quarter to twelve', 'quarter past eleven', 'half past eleven', "eleven o'clock", '🕚'],
    ['12:00 is…', "twelve o'clock", 'half past twelve', 'quarter to twelve', 'quarter past twelve', '🕛']
  ]));
  add('conversation-coach', 'Conversation Coach', 'Everyday English', '🗨️', 'Choose the best reply in a conversation.', choose([
    ['“What is your name?”', 'My name is Lucy.', 'I am ten years old.', 'It is sunny.', 'At home.'],
    ['“Where do you live?”', 'I live in Shanghai.', 'I like noodles.', 'I am happy.', 'It is Monday.'],
    ['“Would you like some juice?”', 'Yes, please.', 'At six.', 'It is mine.', 'I can swim.'],
    ['“Can you help me?”', 'Of course.', 'Blue and green.', 'Yesterday.', 'Two books.'],
    ['“Have a nice day!”', 'You too!', 'No, it is not.', 'I have a pencil.', 'On the table.']
  ]));

  const finalLevels = [
    { type: 'choice', prompt: 'Choose the correct plural of “mouse”.', answer: 'mice', options: ['mice', 'mouses', 'mousees', 'mices'] },
    { type: 'spell', prompt: 'Spell the opposite of “cold”.', answer: 'HOT', visual: '🔥' },
    { type: 'match', prompt: 'Match the final word pairs.', pairs: [['quick', 'fast'], ['begin', 'start'], ['large', 'big']] },
    { type: 'build', prompt: 'Build the final sentence.', answer: 'English is fun to learn' },
    { type: 'collect', prompt: 'Choose all the correct sentences.', options: ['She is happy.', 'They are ready.', 'He am tall.', 'I are here.', 'We like books.'], answers: ['She is happy.', 'They are ready.', 'We like books.'] }
  ];
  add('final-word-quest', 'Final Word Quest', 'Everyday English', '🏆', 'A five-part mix of everything you learned.', finalLevels);

  global.GAMES = games;
})(window);
