import type { Topic, Question } from '../types';

export const TOPICS_BY_SUBJECT: Record<string, Topic[]> = {
  python: [
    { id: 'py-1', subjectId: 'python', title: 'Introduction to Python', description: 'Setting up Python, writing your first script, understanding the interpreter', estimatedMinutes: 20, difficulty: 'Easy', tags: ['basics', 'setup', 'syntax'] },
    { id: 'py-2', subjectId: 'python', title: 'Variables and Data Types', description: 'Integers, floats, strings, booleans, and type conversion', estimatedMinutes: 25, difficulty: 'Easy', tags: ['variables', 'types', 'basics'] },
    { id: 'py-3', subjectId: 'python', title: 'Control Flow', description: 'If statements, loops (for/while), break, continue, and pass', estimatedMinutes: 30, difficulty: 'Easy', tags: ['control', 'loops', 'conditionals'] },
    { id: 'py-4', subjectId: 'python', title: 'Functions', description: 'Defining and calling functions, arguments, return values, scope', estimatedMinutes: 35, difficulty: 'Easy', tags: ['functions', 'scope'] },
    { id: 'py-5', subjectId: 'python', title: 'Lists and Tuples', description: 'Creating, indexing, slicing, and manipulating sequences', estimatedMinutes: 30, difficulty: 'Easy', tags: ['lists', 'tuples', 'sequences'] },
    { id: 'py-6', subjectId: 'python', title: 'Dictionaries and Sets', description: 'Key-value pairs, set operations, and practical use cases', estimatedMinutes: 30, difficulty: 'Medium', tags: ['dict', 'sets', 'collections'] },
    { id: 'py-7', subjectId: 'python', title: 'Object-Oriented Programming', description: 'Classes, objects, inheritance, polymorphism, and encapsulation', estimatedMinutes: 50, difficulty: 'Medium', tags: ['oop', 'classes', 'objects'] },
    { id: 'py-8', subjectId: 'python', title: 'File I/O', description: 'Reading and writing files, handling errors, working with CSV and JSON', estimatedMinutes: 35, difficulty: 'Medium', tags: ['files', 'io', 'json'] },
  ],
  algebra: [
    { id: 'alg-1', subjectId: 'algebra', title: 'Variables and Expressions', description: 'Understanding variables, constants, and algebraic expressions', estimatedMinutes: 20, difficulty: 'Easy', tags: ['variables', 'expressions'] },
    { id: 'alg-2', subjectId: 'algebra', title: 'Solving Linear Equations', description: 'One-variable and two-variable linear equations with step-by-step methods', estimatedMinutes: 30, difficulty: 'Easy', tags: ['equations', 'linear'] },
    { id: 'alg-3', subjectId: 'algebra', title: 'Quadratic Equations', description: 'Factoring, completing the square, and the quadratic formula', estimatedMinutes: 40, difficulty: 'Medium', tags: ['quadratic', 'factoring'] },
    { id: 'alg-4', subjectId: 'algebra', title: 'Systems of Equations', description: 'Solving systems by substitution, elimination, and graphing', estimatedMinutes: 35, difficulty: 'Medium', tags: ['systems', 'simultaneous'] },
    { id: 'alg-5', subjectId: 'algebra', title: 'Polynomials', description: 'Adding, subtracting, multiplying, and dividing polynomials', estimatedMinutes: 40, difficulty: 'Medium', tags: ['polynomials', 'operations'] },
    { id: 'alg-6', subjectId: 'algebra', title: 'Functions and Graphs', description: 'Function notation, domain and range, graphing linear and quadratic functions', estimatedMinutes: 45, difficulty: 'Medium', tags: ['functions', 'graphs'] },
  ],
  physics: [
    { id: 'phy-1', subjectId: 'physics', title: "Newton's Laws of Motion", description: 'The three fundamental laws governing force, mass, and acceleration', estimatedMinutes: 35, difficulty: 'Easy', tags: ['mechanics', 'forces', 'newton'] },
    { id: 'phy-2', subjectId: 'physics', title: 'Energy and Work', description: 'Kinetic energy, potential energy, work-energy theorem, and conservation', estimatedMinutes: 40, difficulty: 'Medium', tags: ['energy', 'work', 'conservation'] },
    { id: 'phy-3', subjectId: 'physics', title: 'Waves and Sound', description: 'Wave properties, frequency, amplitude, resonance, and Doppler effect', estimatedMinutes: 40, difficulty: 'Medium', tags: ['waves', 'sound', 'frequency'] },
    { id: 'phy-4', subjectId: 'physics', title: 'Electricity and Circuits', description: 'Ohm\'s Law, series and parallel circuits, power, and resistance', estimatedMinutes: 45, difficulty: 'Medium', tags: ['electricity', 'circuits', 'ohm'] },
    { id: 'phy-5', subjectId: 'physics', title: 'Quantum Mechanics Intro', description: 'Wave-particle duality, Heisenberg uncertainty, and quantum numbers', estimatedMinutes: 60, difficulty: 'Hard', tags: ['quantum', 'modern', 'advanced'] },
  ],
  worldhistory: [
    { id: 'hist-1', subjectId: 'worldhistory', title: 'Ancient Mesopotamia', description: 'Sumer, Babylon, cuneiform writing, and the first cities', estimatedMinutes: 25, difficulty: 'Easy', tags: ['ancient', 'mesopotamia', 'civilization'] },
    { id: 'hist-2', subjectId: 'worldhistory', title: 'The Roman Empire', description: 'Rise, peak, and fall of Rome — its government, culture, and legacy', estimatedMinutes: 40, difficulty: 'Easy', tags: ['rome', 'empire', 'ancient'] },
    { id: 'hist-3', subjectId: 'worldhistory', title: 'The Renaissance', description: 'European rebirth in art, science, and philosophy (14th–17th century)', estimatedMinutes: 35, difficulty: 'Medium', tags: ['renaissance', 'europe', 'art'] },
    { id: 'hist-4', subjectId: 'worldhistory', title: 'World War II', description: 'Causes, major campaigns, the Holocaust, and aftermath', estimatedMinutes: 55, difficulty: 'Medium', tags: ['ww2', 'modern', 'war'] },
  ],
  biology: [
    { id: 'bio-1', subjectId: 'biology', title: 'Cell Structure and Function', description: 'Prokaryotes, eukaryotes, organelles, and the cell membrane', estimatedMinutes: 35, difficulty: 'Easy', tags: ['cells', 'organelles', 'basics'] },
    { id: 'bio-2', subjectId: 'biology', title: 'DNA and Genetics', description: 'DNA replication, transcription, translation, inheritance, and mutations', estimatedMinutes: 50, difficulty: 'Medium', tags: ['dna', 'genetics', 'heredity'] },
    { id: 'bio-3', subjectId: 'biology', title: 'Evolution by Natural Selection', description: "Darwin's theory, evidence for evolution, adaptation, and speciation", estimatedMinutes: 40, difficulty: 'Medium', tags: ['evolution', 'darwin', 'adaptation'] },
    { id: 'bio-4', subjectId: 'biology', title: 'Human Digestive System', description: 'Organs, processes, enzymes, and nutrient absorption', estimatedMinutes: 30, difficulty: 'Easy', tags: ['digestion', 'human', 'anatomy'] },
  ],
};

export const SAMPLE_QUESTIONS: Record<string, Question[]> = {
  python: [
    {
      id: 'q-py-1',
      text: 'What is the output of: print(type(3.14))?',
      options: ["<class 'int'>", "<class 'float'>", "<class 'number'>", "<class 'decimal'>"],
      correctIndex: 1,
      explanation: '3.14 is a floating-point number, so its type is float in Python.',
    },
    {
      id: 'q-py-2',
      text: 'Which keyword is used to define a function in Python?',
      options: ['function', 'func', 'def', 'define'],
      correctIndex: 2,
      explanation: 'In Python, the "def" keyword is used to define a function.',
    },
    {
      id: 'q-py-3',
      text: 'What does the "len()" function return?',
      options: ['The largest element', 'The number of elements', 'The last element', 'The sum of elements'],
      correctIndex: 1,
      explanation: 'len() returns the number of items in an object such as a list, string, or dictionary.',
    },
    {
      id: 'q-py-4',
      text: 'How do you create a list in Python?',
      options: ['list = (1, 2, 3)', 'list = {1, 2, 3}', 'list = [1, 2, 3]', 'list = <1, 2, 3>'],
      correctIndex: 2,
      explanation: 'Lists are created using square brackets [ ] in Python.',
    },
  ],
  algebra: [
    {
      id: 'q-alg-1',
      text: 'Solve for x: 2x + 6 = 18',
      options: ['x = 4', 'x = 6', 'x = 12', 'x = 3'],
      correctIndex: 1,
      explanation: '2x = 18 − 6 = 12, so x = 6.',
    },
    {
      id: 'q-alg-2',
      text: 'What is the slope of the line y = 3x − 7?',
      options: ['−7', '3', '7', '−3'],
      correctIndex: 1,
      explanation: 'In the form y = mx + b, m is the slope. Here m = 3.',
    },
    {
      id: 'q-alg-3',
      text: 'Factor: x² − 9',
      options: ['(x − 3)(x − 3)', '(x + 3)(x − 3)', '(x + 9)(x − 1)', '(x − 9)(x + 1)'],
      correctIndex: 1,
      explanation: 'x² − 9 is a difference of squares: (x + 3)(x − 3).',
    },
  ],
};
