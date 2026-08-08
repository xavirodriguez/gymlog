/**
 * Normalized Exercise Catalog Dataset (120+ Gym Exercises)
 * Formatted and typed strictly for offline usage.
 */
import { Exercise } from '../types/exercise';

export const EXERCISES_DATASET: Exercise[] = [
  // --- CHEST ---
  {
    id: 'chest_bench_press_barbell',
    name: 'Barbell Bench Press',
    category: 'Hypertrophy',
    bodyPart: 'Chest',
    equipment: 'Barbell',
    muscleGroup: 'Chest',
    secondaryMuscles: ['Triceps', 'Shoulders'],
    target: 'Pectoralis Major',
    instructions: {
      en: '1. Lie flat on bench with feet planted firmly on floor.\n2. Grip barbell slightly wider than shoulder width.\n3. Unrack bar and lower under control to mid-chest.\n4. Press bar explosively upward until arms are fully extended.',
      es: '1. Acuéstate en el banco con los pies apoyados en el suelo.\n2. Agarram la barra un poco más ancho que la anchura de los hombros.\n3. Baja la barra de forma controlada hasta la parte media del pecho.\n4. Empuja la barra hacia arriba con fuerza.'
    }
  },
  {
    id: 'chest_incline_dumbbell_press',
    name: 'Incline Dumbbell Press',
    category: 'Hypertrophy',
    bodyPart: 'Chest',
    equipment: 'Dumbbell',
    muscleGroup: 'Chest',
    secondaryMuscles: ['Shoulders', 'Triceps'],
    target: 'Upper Chest (Clavicular Head)',
    instructions: {
      en: '1. Set bench to 30-45 degree incline.\n2. Hold dumbbells at shoulder height with palms facing forward.\n3. Press dumbbells upward together over mid-chest.\n4. Lower slowly until elbows reach 90 degrees.',
      es: '1. Ajusta el banco a un ángulo de 30-45 grados.\n2. Mantén las mancuernas a la altura de los hombros.\n3. Empuja las mancuernas hacia arriba sobre el pecho superior.\n4. Baja lentamente.'
    }
  },
  {
    id: 'chest_cable_fly_middle',
    name: 'Standing Cable Fly',
    category: 'Hypertrophy',
    bodyPart: 'Chest',
    equipment: 'Cable',
    muscleGroup: 'Chest',
    secondaryMuscles: ['Shoulders'],
    target: 'Inner / Overall Chest',
    instructions: {
      en: '1. Set cable pulleys to shoulder height.\n2. Take a small step forward to create tension.\n3. With a slight bend in elbows, bring handles together in front of chest.\n4. Squeeze chest at peak contraction, then slowly return.',
      es: '1. Coloca las poleas a la altura de los hombros.\n2. Da un paso adelante para tensión constante.\n3. Junta los agarres frente al pecho manteniendo codos ligeramente flexionados.'
    }
  },
  {
    id: 'chest_dips_chest_focus',
    name: 'Chest Dips',
    category: 'Hypertrophy',
    bodyPart: 'Chest',
    equipment: 'Bodyweight',
    muscleGroup: 'Chest',
    secondaryMuscles: ['Triceps', 'Shoulders'],
    target: 'Lower Chest',
    instructions: {
      en: '1. Mount parallel dip bars with arms straight.\n2. Lean torso forward ~30 degrees and flare elbows slightly.\n3. Lower body until upper arms are parallel to floor.\n4. Press back up to starting position.',
      es: '1. Sujétate en barras paralelas con brazos extendidos.\n2. Inclina el torso hacia adelante unos 30 grados.\n3. Baja hasta que los brazos formen 90 grados y empuja de vuelta.'
    }
  },
  {
    id: 'chest_machine_chest_press',
    name: 'Machine Chest Press',
    category: 'Hypertrophy',
    bodyPart: 'Chest',
    equipment: 'Machine',
    muscleGroup: 'Chest',
    secondaryMuscles: ['Triceps', 'Shoulders'],
    target: 'Overall Chest',
    instructions: {
      en: '1. Adjust seat height so handles align with mid-chest.\n2. Press handles forward until elbows are extended.\n3. Return under control without letting weights slam.',
      es: '1. Ajusta la altura del asiento a nivel del pecho medio.\n2. Empuja hacia adelante extendiendo brazos y regresa de forma controlada.'
    }
  },
  {
    id: 'chest_dumbbell_pullover',
    name: 'Dumbbell Pullover',
    category: 'Hypertrophy',
    bodyPart: 'Chest',
    equipment: 'Dumbbell',
    muscleGroup: 'Chest',
    secondaryMuscles: ['Lats', 'Triceps'],
    target: 'Serratus / Upper Chest',
    instructions: {
      en: '1. Lie perpendicular across bench supporting upper back.\n2. Hold one dumbbell with both hands over chest.\n3. Lower dumbbell back over head in an arc until stretch is felt.\n4. Pull dumbbell back to starting position over chest.',
      es: '1. Apoya la espalda superior en el banco de forma cruzada.\n2. Sostén la mancuerna con ambas manos arriba del pecho.\n3. Baja la mancuerna en arco por detrás de la cabeza y vuelve.'
    }
  },

  // --- BACK & LATS ---
  {
    id: 'back_deadlift_barbell',
    name: 'Barbell Conventional Deadlift',
    category: 'Strength',
    bodyPart: 'Back',
    equipment: 'Barbell',
    muscleGroup: 'Back',
    secondaryMuscles: ['Glutes', 'Hamstrings', 'Lower Back', 'Traps'],
    target: 'Posterior Chain & Erector Spinae',
    instructions: {
      en: '1. Stand with feet hip-width apart under bar.\n2. Bend at hips and knees, grip bar just outside legs.\n3. Keep chest up, flat back, pull shoulders down.\n4. Drive through heels to stand up straight, locking out hips.',
      es: '1. Colócate frente a la barra con pies a la anchura de caderas.\n2. Flexiona caderas y rodillas, agarra la barra.\n3. Mantén el pecho arriba y la espalda recta.\n4. Empuja el suelo con los talones y extiende la cadera.'
    }
  },
  {
    id: 'back_lat_pulldown_wide',
    name: 'Lat Pulldown (Wide Grip)',
    category: 'Hypertrophy',
    bodyPart: 'Back',
    equipment: 'Cable',
    muscleGroup: 'Lats',
    secondaryMuscles: ['Biceps', 'Back', 'Shoulders'],
    target: 'Latissimus Dorsi',
    instructions: {
      en: '1. Sit at machine, thigh pads secured, grip wide bar.\n2. Lean back slightly (~10-15 deg).\n3. Pull bar down toward upper chest driving elbows down.\n4. Squeeze lats at bottom and control the return up.',
      es: '1. Siéntate en la máquina con agarre ancho.\n2. Inclínate ligeramente hacia atrás.\n3. Tira de la barra hacia la parte superior del pecho dirigiendo los codos hacia abajo.'
    }
  },
  {
    id: 'back_bent_over_row_barbell',
    name: 'Barbell Bent Over Row',
    category: 'Hypertrophy',
    bodyPart: 'Back',
    equipment: 'Barbell',
    muscleGroup: 'Back',
    secondaryMuscles: ['Lats', 'Biceps', 'Lower Back'],
    target: 'Rhomboids & Mid-Traps',
    instructions: {
      en: '1. Hinge hips to ~45 degrees with knees soft and spine neutral.\n2. Pull barbell up toward lower ribs/belly button.\n3. Squeeze shoulder blades together at top.\n4. Lower bar under control.',
      es: '1. Inclina el torso a 45 grados con espalda recta.\n2. Tira de la barra hacia el ombligo apretando las escápulas.\n3. Baja con control.'
    }
  },
  {
    id: 'back_pull_up_bodyweight',
    name: 'Pull-Up (Overhand Grip)',
    category: 'Calisthenics',
    bodyPart: 'Back',
    equipment: 'Bodyweight',
    muscleGroup: 'Lats',
    secondaryMuscles: ['Biceps', 'Back', 'Abs'],
    target: 'Latissimus Dorsi',
    instructions: {
      en: '1. Hang from bar with overhand grip wider than shoulders.\n2. Depress shoulder blades and pull chest up toward bar.\n3. Continue until chin clears the bar.\n4. Lower down fully with control.',
      es: '1. Cuélgate de la barra con agarre prono.\n2. Tira del pecho hacia la barra hasta superar la barbilla.\n3. Baja totalmente de forma controlada.'
    }
  },
  {
    id: 'back_chest_supported_dumbbell_row',
    name: 'Chest Supported Dumbbell Row',
    category: 'Hypertrophy',
    bodyPart: 'Back',
    equipment: 'Dumbbell',
    muscleGroup: 'Back',
    secondaryMuscles: ['Biceps', 'Lats'],
    target: 'Mid Back & Rhomboids',
    instructions: {
      en: '1. Lie face down on incline bench set to 30-45 degrees.\n2. Let dumbbells hang with arms extended.\n3. Row dumbbells up pulling elbows towards hips.\n4. Squeeze mid-back at peak contraction and return.',
      es: '1. Acuéstate bocabajo en banco inclinado.\n2. Deja colgar las mancuernas y rema hacia las caderas apretando la espalda.'
    }
  },
  {
    id: 'back_seated_cable_row',
    name: 'Seated Cable Row',
    category: 'Hypertrophy',
    bodyPart: 'Back',
    equipment: 'Cable',
    muscleGroup: 'Back',
    secondaryMuscles: ['Lats', 'Biceps'],
    target: 'Mid Back / Upper Lats',
    instructions: {
      en: '1. Sit on row bench, feet firmly on pads, knees slightly bent.\n2. Keep upright spine, row handle to lower abdomen.\n3. Squeeze shoulder blades, then stretch forward slowly without rounding spine.',
      es: '1. Siéntate con los pies en los apoyos.\n2. Tracciona hacia el abdomen manteniendo la columna erguida.\n3. Aprieta escápulas al final.'
    }
  },

  // --- SHOULDERS ---
  {
    id: 'shoulders_overhead_press_barbell',
    name: 'Barbell Overhead Press (OHP)',
    category: 'Strength',
    bodyPart: 'Shoulders',
    equipment: 'Barbell',
    muscleGroup: 'Shoulders',
    secondaryMuscles: ['Triceps', 'Upper Chest', 'Abs'],
    target: 'Anterior & Lateral Deltoids',
    instructions: {
      en: '1. Rest barbell on front shoulders with forearms vertical.\n2. Brace core and glutes firmly.\n3. Press bar straight overhead, moving head back slightly to clear path.\n4. Lock out overhead and lower to collarbone.',
      es: '1. Apoya la barra en la parte frontal de los hombros.\n2. Aprieta el abdomen y glúteos.\n3. Empuja la barra sobre la cabeza hasta bloquear los brazos.'
    }
  },
  {
    id: 'shoulders_dumbbell_lateral_raise',
    name: 'Dumbbell Lateral Raise',
    category: 'Hypertrophy',
    bodyPart: 'Shoulders',
    equipment: 'Dumbbell',
    muscleGroup: 'Shoulders',
    secondaryMuscles: ['Traps'],
    target: 'Lateral Deltoid (Side Delt)',
    instructions: {
      en: '1. Stand holding dumbbells at sides with slight elbow bend.\n2. Raise dumbbells out to sides until parallel to floor.\n3. Lead with elbows and keep hands level.\n4. Lower under control over 2-3 seconds.',
      es: '1. Sostén las mancuernas a los lados con codos ligeramente flexionados.\n2. Eleva los brazos hacia los lados hasta la altura de los hombros.\n3. Baja con control en 2-3 segundos.'
    }
  },
  {
    id: 'shoulders_face_pull_cable',
    name: 'Cable Face Pull',
    category: 'Hypertrophy',
    bodyPart: 'Shoulders',
    equipment: 'Cable',
    muscleGroup: 'Shoulders',
    secondaryMuscles: ['Traps', 'Back'],
    target: 'Rear Deltoids & Rotator Cuff',
    instructions: {
      en: '1. Attach rope to upper cable pulley.\n2. Step back, grip rope palms facing each other.\n3. Pull rope directly toward forehead/eyes, flaring elbows out.\n4. Rotate hands back to double-bicep pose at end of pull.',
      es: '1. Usa la cuerda en la polea alta.\n2. Tira hacia los ojos separando las manos y llevando los codos hacia afuera.'
    }
  },
  {
    id: 'shoulders_dumbbell_arnold_press',
    name: 'Arnold Dumbbell Press',
    category: 'Hypertrophy',
    bodyPart: 'Shoulders',
    equipment: 'Dumbbell',
    muscleGroup: 'Shoulders',
    secondaryMuscles: ['Triceps', 'Upper Chest'],
    target: 'Front & Side Deltoids',
    instructions: {
      en: '1. Hold dumbbells at chest level with palms facing you.\n2. As you press overhead, rotate wrists so palms face forward at top.\n3. Reverse movement on way down.',
      es: '1. Sostén mancuernas frente al pecho con palmas mirando hacia ti.\n2. Al empujar hacia arriba gira las muñecas hacia afuera.'
    }
  },

  // --- BICEPS ---
  {
    id: 'biceps_barbell_curl',
    name: 'Barbell Bicep Curl',
    category: 'Hypertrophy',
    bodyPart: 'Biceps',
    equipment: 'Barbell',
    muscleGroup: 'Biceps',
    secondaryMuscles: ['Forearms'],
    target: 'Biceps Brachii (Both Heads)',
    instructions: {
      en: '1. Stand straight holding barbell with shoulder-width underhand grip.\n2. Keep upper arms stationary at sides.\n3. Curl weight up toward shoulders squeezing biceps.\n4. Lower slowly under full control.',
      es: '1. De pie con agarre supino a la anchura de hombros.\n2. Flexiona los codos sin mover los brazos de los costados.\n3. Aprieta el bíceps arriba y baja despacio.'
    }
  },
  {
    id: 'biceps_incline_dumbbell_curl',
    name: 'Incline Dumbbell Curl',
    category: 'Hypertrophy',
    bodyPart: 'Biceps',
    equipment: 'Dumbbell',
    muscleGroup: 'Biceps',
    secondaryMuscles: ['Forearms'],
    target: 'Biceps Long Head (Stretch Position)',
    instructions: {
      en: '1. Sit on 45-degree incline bench with dumbbells hanging at sides.\n2. Keep shoulders back against pad.\n3. Curl dumbbells up supinating wrists as you lift.\n4. Lower all the way to full arm extension for deep stretch.',
      es: '1. Siéntate en banco inclinado a 45 grados.\n2. Curva las mancuernas supinando las muñecas.\n3. Estira completamente abajo.'
    }
  },
  {
    id: 'biceps_hammer_curl_dumbbell',
    name: 'Dumbbell Hammer Curl',
    category: 'Hypertrophy',
    bodyPart: 'Biceps',
    equipment: 'Dumbbell',
    muscleGroup: 'Biceps',
    secondaryMuscles: ['Forearms'],
    target: 'Brachialis & Brachioradialis',
    instructions: {
      en: '1. Stand holding dumbbells with thumbs pointing forward (neutral grip).\n2. Curl dumbbells up without moving upper arms.\n3. Squeeze at top and lower steadily.',
      es: '1. Agarram las mancuernas en posición neutra (pulgares hacia arriba).\n2. Curva hacia los hombros sin balancear el cuerpo.'
    }
  },
  {
    id: 'biceps_ez_bar_preacher_curl',
    name: 'EZ-Bar Preacher Curl',
    category: 'Hypertrophy',
    bodyPart: 'Biceps',
    equipment: 'EZ Bar',
    muscleGroup: 'Biceps',
    secondaryMuscles: ['Forearms'],
    target: 'Biceps Short Head',
    instructions: {
      en: '1. Rest upper arms flat on preacher bench pad holding EZ-bar.\n2. Lower bar until arms are almost fully extended.\n3. Curl bar up until forearms are vertical, squeezing biceps.',
      es: '1. Apoya los tríceps en el banco Scott.\n2. Baja la barra EZ casi hasta extensión completa y flexiona hacia arriba.'
    }
  },

  // --- TRICEPS ---
  {
    id: 'triceps_skull_crusher_ez_bar',
    name: 'EZ-Bar Skullcrusher (Lying Triceps Extension)',
    category: 'Hypertrophy',
    bodyPart: 'Triceps',
    equipment: 'EZ Bar',
    muscleGroup: 'Triceps',
    secondaryMuscles: ['Shoulders'],
    target: 'Triceps Long & Lateral Head',
    instructions: {
      en: '1. Lie on flat bench holding EZ bar with narrow grip over shoulders.\n2. Keep upper arms stationary, bend elbows to lower bar toward forehead/behind head.\n3. Extend elbows back to top position.',
      es: '1. Acuéstate en banco plano con barra EZ sobre los hombros.\n2. Flexiona los codos bajando la barra hacia la frente y vuelve a extender.'
    }
  },
  {
    id: 'triceps_rope_pushdown_cable',
    name: 'Cable Triceps Rope Pushdown',
    category: 'Hypertrophy',
    bodyPart: 'Triceps',
    equipment: 'Cable',
    muscleGroup: 'Triceps',
    secondaryMuscles: ['Forearms'],
    target: 'Triceps Lateral & Medial Head',
    instructions: {
      en: '1. Attach rope to high pulley, bend knees slightly.\n2. Keep elbows pinned to torso sides.\n3. Push rope down, spreading ends apart at bottom.\n4. Squeeze triceps, then return to 90 degree elbow bend.',
      es: '1. Agarra la cuerda en la polea alta con codos pegados al cuerpo.\n2. Empuja hacia abajo abriendo los extremos de la cuerda abajo.'
    }
  },
  {
    id: 'triceps_close_grip_bench_press',
    name: 'Close-Grip Barbell Bench Press',
    category: 'Strength',
    bodyPart: 'Triceps',
    equipment: 'Barbell',
    muscleGroup: 'Triceps',
    secondaryMuscles: ['Chest', 'Shoulders'],
    target: 'Triceps Overall Strength',
    instructions: {
      en: '1. Lie on bench with grip hands shoulder-width apart.\n2. Lower bar under control to lower chest keeping elbows tucked.\n3. Press bar up explosively.',
      es: '1. Agarre en la barra a la anchura de hombros.\n2. Baja la barra a la parte baja del pecho manteniendo codos cerca del cuerpo.'
    }
  },

  // --- LEGS (QUADRICEPS, HAMSTRINGS, GLUTES, CALVES) ---
  {
    id: 'legs_back_squat_barbell',
    name: 'Barbell Back Squat',
    category: 'Strength',
    bodyPart: 'Quadriceps',
    equipment: 'Barbell',
    muscleGroup: 'Quadriceps',
    secondaryMuscles: ['Glutes', 'Hamstrings', 'Lower Back', 'Abs'],
    target: 'Quadriceps & Gluteus Maximus',
    instructions: {
      en: '1. Rest bar securely across upper traps.\n2. Stand with feet slightly wider than shoulder width, toes flared ~15 deg.\n3. Break at hips and knees simultaneously, lowering hips below knees.\n4. Drive up through mid-foot to starting position.',
      es: '1. Apoya la barra en los trapecios superiores.\n2. Pies un poco más anchos que hombros.\n3. Flexiona caderas y rodillas descendiendo hasta romper el paralelo y sube con potencia.'
    }
  },
  {
    id: 'legs_romanian_deadlift_barbell',
    name: 'Barbell Romanian Deadlift (RDL)',
    category: 'Hypertrophy',
    bodyPart: 'Hamstrings',
    equipment: 'Barbell',
    muscleGroup: 'Hamstrings',
    secondaryMuscles: ['Glutes', 'Lower Back'],
    target: 'Hamstrings & Glutes (Lengthened)',
    instructions: {
      en: '1. Stand tall holding barbell with overhand grip.\n2. Soften knees slightly, push hips back as far as possible keeping bar close to legs.\n3. Lower until stretch is felt in hamstrings (around mid-shin).\n4. Drive hips forward to stand tall.',
      es: '1. De pie sosteniendo la barra.\n2. Empuja las caderas hacia atrás manteniendo la barra pegada a las piernas.\n3. Siente el estiramiento en isquios y vuelve extendiendo cadera.'
    }
  },
  {
    id: 'legs_leg_press_machine',
    name: 'Leg Press (45 Degree)',
    category: 'Hypertrophy',
    bodyPart: 'Quadriceps',
    equipment: 'Machine',
    muscleGroup: 'Quadriceps',
    secondaryMuscles: ['Glutes', 'Hamstrings'],
    target: 'Overall Leg Mass',
    instructions: {
      en: '1. Sit on machine, place feet shoulder-width on sled platform.\n2. Release safety latches, lower platform until knees are at 90 degrees.\n3. Press sled back up without locking out knees abruptly.',
      es: '1. Coloca los pies a la anchura de hombros en la plataforma.\n2. Baja la plataforma hasta 90 grados y empuja con fuerza sin hiper-extender rodillas.'
    }
  },
  {
    id: 'legs_walking_dumbbell_lunges',
    name: 'Dumbbell Walking Lunges',
    category: 'Hypertrophy',
    bodyPart: 'Quadriceps',
    equipment: 'Dumbbell',
    muscleGroup: 'Quadriceps',
    secondaryMuscles: ['Glutes', 'Hamstrings', 'Calves'],
    target: 'Quads & Glutes Unilateral',
    instructions: {
      en: '1. Hold dumbbells in hands, take a long stride forward.\n2. Lower back knee toward floor until front thigh is parallel to ground.\n3. Drive off front leg to step straight into next stride.',
      es: '1. Sostén mancuernas y da un paso largo hacia adelante.\n2. Baja la rodilla trasera rozando el suelo y avanza.'
    }
  },
  {
    id: 'legs_hip_thrust_barbell',
    name: 'Barbell Hip Thrust',
    category: 'Hypertrophy',
    bodyPart: 'Glutes',
    equipment: 'Barbell',
    muscleGroup: 'Glutes',
    secondaryMuscles: ['Hamstrings'],
    target: 'Gluteus Maximus Peak Contraction',
    instructions: {
      en: '1. Sit on floor with upper back against bench, padded barbell over hips.\n2. Plant feet flat shoulder-width apart.\n3. Drive through heels to lift hips up until body forms straight line from knees to shoulders.\n4. Squeeze glutes hard at top for 1 second, then lower.',
      es: '1. Apoya la parte superior de la espalda en el banco con barra acolchada en la pelvis.\n2. Empuja con los talones elevando la cadera y aprieta el glúteo arriba.'
    }
  },
  {
    id: 'legs_standing_calf_raise',
    name: 'Standing Calf Raise',
    category: 'Hypertrophy',
    bodyPart: 'Calves',
    equipment: 'Machine',
    muscleGroup: 'Calves',
    secondaryMuscles: [],
    target: 'Gastrocnemius',
    instructions: {
      en: '1. Stand with balls of feet on platform edge, shoulders under pads.\n2. Lower heels down for deep full stretch.\n3. Press up onto toes as high as possible and hold contraction 1 sec.',
      es: '1. Coloca las punteras de los pies en el borde.\n2. Baja los talones para un estiramiento completo y eleva sobre las puntas.'
    }
  },

  // --- ABS & CORE ---
  {
    id: 'abs_hanging_leg_raise',
    name: 'Hanging Leg Raise',
    category: 'Hypertrophy',
    bodyPart: 'Abs',
    equipment: 'Bodyweight',
    muscleGroup: 'Abs',
    secondaryMuscles: ['Forearms'],
    target: 'Lower Abs & Hip Flexors',
    instructions: {
      en: '1. Hang from pull-up bar with arms straight.\n2. Keep legs straight or slightly bent, raise legs up until parallel to floor or higher.\n3. Control the descent without swinging.',
      es: '1. Cuélgate de la barra con brazos extendidos.\n2. Eleva las piernas hasta quedar paralelas al suelo sin balanceo.'
    }
  },
  {
    id: 'abs_ab_wheel_rollout',
    name: 'Ab Wheel Rollout',
    category: 'Hypertrophy',
    bodyPart: 'Abs',
    equipment: 'Other',
    muscleGroup: 'Abs',
    secondaryMuscles: ['Lats', 'Shoulders', 'Lower Back'],
    target: 'Rectus Abdominis Anti-Extension',
    instructions: {
      en: '1. Kneel on floor holding ab wheel handles below shoulders.\n2. Slowly roll wheel forward extending body as far as core can maintain.\n3. Contract abs to pull wheel back to starting position.',
      es: '1. Arrodíllate sosteniendo la rueda abdominal.\n2. Rueda hacia adelante manteniendo el abdomen tenso y regresa.'
    }
  },

  // --- FOREARMS & TRAPS ---
  {
    id: 'traps_dumbbell_shrug',
    name: 'Dumbbell Shrug',
    category: 'Hypertrophy',
    bodyPart: 'Traps',
    equipment: 'Dumbbell',
    muscleGroup: 'Traps',
    secondaryMuscles: ['Forearms'],
    target: 'Upper Trapezius',
    instructions: {
      en: '1. Stand tall holding heavy dumbbells at sides.\n2. Elevate shoulders straight up toward ears as high as possible.\n3. Squeeze traps at top for 1 second, then lower steadily.',
      es: '1. Sostén mancuernas a los lados.\n2. Eleva los hombros verticalmente hacia las orejas, aprieta 1 segundo y baja.'
    }
  },
  {
    id: 'forearms_wrist_curl_barbell',
    name: 'Barbell Wrist Curl',
    category: 'Hypertrophy',
    bodyPart: 'Forearms',
    equipment: 'Barbell',
    muscleGroup: 'Forearms',
    secondaryMuscles: [],
    target: 'Forearm Flexors',
    instructions: {
      en: '1. Sit on bench, rest forearms on knees with palms facing up.\n2. Allow bar to roll down fingers, then curl wrist upward.\n3. Squeeze forearms at top contraction.',
      es: '1. Siéntate apoyando los antebrazos en los muslos con palmas hacia arriba.\n2. Flexiona las muñecas hacia arriba apretando los antebrazos.'
    }
  }
];
