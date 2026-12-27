// Written by generate.js (stage: high-noon, seed: 1). Do not edit by hand; run the generator again.
var EXTRA_PUZZLES = [
 {
  "id": "high-noon-take-1",
  "title": "High Noon: Take 1",
  "genre": "Western",
  "level": "Easy",
  "generated": true,
  "size": 5,
  "sceneMap": [
   "SSSJJ",
   "SSSJJ",
   "MMMMM",
   "GGMBB",
   "GGMBB"
  ],
  "scenes": {
   "S": {
    "name": "The Saloon",
    "color": "#d9b38c",
    "label": [
     1,
     0,
     3
    ],
    "short": "Saloon"
   },
   "J": {
    "name": "The Jail",
    "color": "#b9bcc6",
    "label": [
     1,
     3,
     2
    ],
    "short": "Jail"
   },
   "M": {
    "name": "Main Street",
    "prep": "on",
    "color": "#e0cf9a",
    "label": [
     2,
     1,
     3
    ],
    "short": "Main Street"
   },
   "G": {
    "name": "The General Store",
    "color": "#b5cf9f",
    "label": [
     4,
     0,
     2
    ],
    "short": "General Store"
   },
   "B": {
    "name": "The Bank",
    "color": "#c9b3d9",
    "label": [
     4,
     3,
     2
    ],
    "short": "Bank"
   }
  },
  "objects": [
   {
    "kind": "piano",
    "label": "Piano",
    "icon": "🎹",
    "occupiable": false,
    "cells": [
     [
      0,
      0
     ]
    ]
   },
   {
    "kind": "cards",
    "label": "Card table",
    "icon": "🃏",
    "occupiable": false,
    "cells": [
     [
      0,
      2
     ]
    ]
   },
   {
    "kind": "stool",
    "label": "Stool",
    "icon": "🪑",
    "sit": true,
    "occupiable": true,
    "cells": [
     [
      1,
      1
     ]
    ]
   },
   {
    "kind": "bars",
    "label": "Cell bars",
    "icon": "⛓️",
    "occupiable": false,
    "cells": [
     [
      0,
      4
     ]
    ]
   },
   {
    "kind": "cot",
    "label": "Cot",
    "icon": "🛏️",
    "sit": true,
    "occupiable": true,
    "cells": [
     [
      1,
      4
     ]
    ]
   },
   {
    "kind": "horse",
    "label": "Horse",
    "icon": "🐎",
    "occupiable": false,
    "cells": [
     [
      2,
      1
     ]
    ]
   },
   {
    "kind": "barrel",
    "label": "Barrel",
    "icon": "🛢️",
    "occupiable": false,
    "cells": [
     [
      2,
      3
     ]
    ]
   },
   {
    "kind": "cactus",
    "label": "Cactus",
    "icon": "🌵",
    "occupiable": false,
    "cells": [
     [
      4,
      2
     ]
    ]
   },
   {
    "kind": "crate",
    "label": "Crate",
    "icon": "📦",
    "occupiable": false,
    "cells": [
     [
      3,
      0
     ]
    ]
   },
   {
    "kind": "rocker",
    "label": "Rocker",
    "icon": "💺",
    "sit": true,
    "occupiable": true,
    "cells": [
     [
      4,
      1
     ]
    ]
   },
   {
    "kind": "safe",
    "label": "Safe",
    "icon": "🔐",
    "occupiable": false,
    "cells": [
     [
      3,
      4
     ]
    ]
   }
  ],
  "lead": "rose",
  "actors": [
   {
    "id": "wyatt",
    "name": "Wyatt",
    "pron": "He",
    "color": "#8ec5f2",
    "clue": "He was <b>beside the cell bars</b> and exactly <b>one column stage left</b> of Doc.",
    "tests": [
     {
      "t": "beside",
      "kind": "bars"
     },
     {
      "t": "colOffset",
      "of": "doc",
      "d": 1
     }
    ]
   },
   {
    "id": "cal",
    "name": "Cal",
    "pron": "He",
    "color": "#b8e08a",
    "clue": "He was <b>sitting down</b> and <b>closer to the audience</b> than Doc.",
    "tests": [
     {
      "t": "sitting"
     },
     {
      "t": "downstageOf",
      "of": "doc"
     }
    ]
   },
   {
    "id": "belle",
    "name": "Belle",
    "pron": "She",
    "color": "#f29e8e",
    "clue": "She was <b>beside the piano</b>.",
    "tests": [
     {
      "t": "beside",
      "kind": "piano"
     }
    ]
   },
   {
    "id": "doc",
    "name": "Doc",
    "pron": "He",
    "color": "#c9a6f2",
    "clue": "He was <b>beside the cactus</b>.",
    "tests": [
     {
      "t": "beside",
      "kind": "cactus"
     }
    ]
   },
   {
    "id": "rose",
    "name": "Rose",
    "pron": "She",
    "color": "#f2c14e",
    "role": "The Lead",
    "clue": "She was <b>alone with the scene-stealer</b>.",
    "tests": [
     {
      "t": "sceneCount",
      "n": 2
     }
    ]
   }
  ]
 },
 {
  "id": "high-noon-take-2",
  "title": "High Noon: Take 2",
  "genre": "Western",
  "level": "Easy",
  "generated": true,
  "size": 5,
  "sceneMap": [
   "SSSJJ",
   "SSSJJ",
   "MMMMM",
   "GGMBB",
   "GGMBB"
  ],
  "scenes": {
   "S": {
    "name": "The Saloon",
    "color": "#d9b38c",
    "label": [
     1,
     0,
     3
    ],
    "short": "Saloon"
   },
   "J": {
    "name": "The Jail",
    "color": "#b9bcc6",
    "label": [
     1,
     3,
     2
    ],
    "short": "Jail"
   },
   "M": {
    "name": "Main Street",
    "prep": "on",
    "color": "#e0cf9a",
    "label": [
     2,
     1,
     3
    ],
    "short": "Main Street"
   },
   "G": {
    "name": "The General Store",
    "color": "#b5cf9f",
    "label": [
     4,
     0,
     2
    ],
    "short": "General Store"
   },
   "B": {
    "name": "The Bank",
    "color": "#c9b3d9",
    "label": [
     4,
     3,
     2
    ],
    "short": "Bank"
   }
  },
  "objects": [
   {
    "kind": "piano",
    "label": "Piano",
    "icon": "🎹",
    "occupiable": false,
    "cells": [
     [
      0,
      0
     ]
    ]
   },
   {
    "kind": "cards",
    "label": "Card table",
    "icon": "🃏",
    "occupiable": false,
    "cells": [
     [
      0,
      2
     ]
    ]
   },
   {
    "kind": "stool",
    "label": "Stool",
    "icon": "🪑",
    "sit": true,
    "occupiable": true,
    "cells": [
     [
      1,
      1
     ]
    ]
   },
   {
    "kind": "bars",
    "label": "Cell bars",
    "icon": "⛓️",
    "occupiable": false,
    "cells": [
     [
      0,
      4
     ]
    ]
   },
   {
    "kind": "cot",
    "label": "Cot",
    "icon": "🛏️",
    "sit": true,
    "occupiable": true,
    "cells": [
     [
      1,
      4
     ]
    ]
   },
   {
    "kind": "horse",
    "label": "Horse",
    "icon": "🐎",
    "occupiable": false,
    "cells": [
     [
      2,
      1
     ]
    ]
   },
   {
    "kind": "barrel",
    "label": "Barrel",
    "icon": "🛢️",
    "occupiable": false,
    "cells": [
     [
      2,
      3
     ]
    ]
   },
   {
    "kind": "cactus",
    "label": "Cactus",
    "icon": "🌵",
    "occupiable": false,
    "cells": [
     [
      4,
      2
     ]
    ]
   },
   {
    "kind": "crate",
    "label": "Crate",
    "icon": "📦",
    "occupiable": false,
    "cells": [
     [
      3,
      0
     ]
    ]
   },
   {
    "kind": "rocker",
    "label": "Rocker",
    "icon": "💺",
    "sit": true,
    "occupiable": true,
    "cells": [
     [
      4,
      1
     ]
    ]
   },
   {
    "kind": "safe",
    "label": "Safe",
    "icon": "🔐",
    "occupiable": false,
    "cells": [
     [
      3,
      4
     ]
    ]
   }
  ],
  "lead": "rose",
  "actors": [
   {
    "id": "wyatt",
    "name": "Wyatt",
    "pron": "He",
    "color": "#8ec5f2",
    "clue": "He was <b>beside the barrel</b> and exactly <b>one column stage left</b> of Cal.",
    "tests": [
     {
      "t": "beside",
      "kind": "barrel"
     },
     {
      "t": "colOffset",
      "of": "cal",
      "d": 1
     }
    ]
   },
   {
    "id": "cal",
    "name": "Cal",
    "pron": "He",
    "color": "#b8e08a",
    "clue": "He was <b>beside the cot</b>.",
    "tests": [
     {
      "t": "beside",
      "kind": "cot"
     }
    ]
   },
   {
    "id": "belle",
    "name": "Belle",
    "pron": "She",
    "color": "#f29e8e",
    "clue": "She was <b>beside the stool</b>.",
    "tests": [
     {
      "t": "beside",
      "kind": "stool"
     }
    ]
   },
   {
    "id": "doc",
    "name": "Doc",
    "pron": "He",
    "color": "#c9a6f2",
    "clue": "He was in the <b>General Store</b>.",
    "tests": [
     {
      "t": "inScene",
      "scene": "G"
     }
    ]
   },
   {
    "id": "rose",
    "name": "Rose",
    "pron": "She",
    "color": "#f2c14e",
    "role": "The Lead",
    "clue": "She was <b>alone with the scene-stealer</b>.",
    "tests": [
     {
      "t": "sceneCount",
      "n": 2
     }
    ]
   }
  ]
 },
 {
  "id": "high-noon-take-3",
  "title": "High Noon: Take 3",
  "genre": "Western",
  "level": "Easy",
  "generated": true,
  "size": 5,
  "sceneMap": [
   "SSSJJ",
   "SSSJJ",
   "MMMMM",
   "GGMBB",
   "GGMBB"
  ],
  "scenes": {
   "S": {
    "name": "The Saloon",
    "color": "#d9b38c",
    "label": [
     1,
     0,
     3
    ],
    "short": "Saloon"
   },
   "J": {
    "name": "The Jail",
    "color": "#b9bcc6",
    "label": [
     1,
     3,
     2
    ],
    "short": "Jail"
   },
   "M": {
    "name": "Main Street",
    "prep": "on",
    "color": "#e0cf9a",
    "label": [
     2,
     1,
     3
    ],
    "short": "Main Street"
   },
   "G": {
    "name": "The General Store",
    "color": "#b5cf9f",
    "label": [
     4,
     0,
     2
    ],
    "short": "General Store"
   },
   "B": {
    "name": "The Bank",
    "color": "#c9b3d9",
    "label": [
     4,
     3,
     2
    ],
    "short": "Bank"
   }
  },
  "objects": [
   {
    "kind": "piano",
    "label": "Piano",
    "icon": "🎹",
    "occupiable": false,
    "cells": [
     [
      0,
      0
     ]
    ]
   },
   {
    "kind": "cards",
    "label": "Card table",
    "icon": "🃏",
    "occupiable": false,
    "cells": [
     [
      0,
      2
     ]
    ]
   },
   {
    "kind": "stool",
    "label": "Stool",
    "icon": "🪑",
    "sit": true,
    "occupiable": true,
    "cells": [
     [
      1,
      1
     ]
    ]
   },
   {
    "kind": "bars",
    "label": "Cell bars",
    "icon": "⛓️",
    "occupiable": false,
    "cells": [
     [
      0,
      4
     ]
    ]
   },
   {
    "kind": "cot",
    "label": "Cot",
    "icon": "🛏️",
    "sit": true,
    "occupiable": true,
    "cells": [
     [
      1,
      4
     ]
    ]
   },
   {
    "kind": "horse",
    "label": "Horse",
    "icon": "🐎",
    "occupiable": false,
    "cells": [
     [
      2,
      1
     ]
    ]
   },
   {
    "kind": "barrel",
    "label": "Barrel",
    "icon": "🛢️",
    "occupiable": false,
    "cells": [
     [
      2,
      3
     ]
    ]
   },
   {
    "kind": "cactus",
    "label": "Cactus",
    "icon": "🌵",
    "occupiable": false,
    "cells": [
     [
      4,
      2
     ]
    ]
   },
   {
    "kind": "crate",
    "label": "Crate",
    "icon": "📦",
    "occupiable": false,
    "cells": [
     [
      3,
      0
     ]
    ]
   },
   {
    "kind": "rocker",
    "label": "Rocker",
    "icon": "💺",
    "sit": true,
    "occupiable": true,
    "cells": [
     [
      4,
      1
     ]
    ]
   },
   {
    "kind": "safe",
    "label": "Safe",
    "icon": "🔐",
    "occupiable": false,
    "cells": [
     [
      3,
      4
     ]
    ]
   }
  ],
  "lead": "rose",
  "actors": [
   {
    "id": "wyatt",
    "name": "Wyatt",
    "pron": "He",
    "color": "#8ec5f2",
    "clue": "He was <b>beside the crate</b>.",
    "tests": [
     {
      "t": "beside",
      "kind": "crate"
     }
    ]
   },
   {
    "id": "cal",
    "name": "Cal",
    "pron": "He",
    "color": "#b8e08a",
    "clue": "He was <b>beside the cactus</b>.",
    "tests": [
     {
      "t": "beside",
      "kind": "cactus"
     }
    ]
   },
   {
    "id": "belle",
    "name": "Belle",
    "pron": "She",
    "color": "#f29e8e",
    "clue": "She was <b>further upstage</b> than Doc.",
    "tests": [
     {
      "t": "upstageOf",
      "of": "doc"
     }
    ]
   },
   {
    "id": "doc",
    "name": "Doc",
    "pron": "He",
    "color": "#c9a6f2",
    "clue": "He was <b>sitting down</b> and in the <b>Saloon</b>.",
    "tests": [
     {
      "t": "sitting"
     },
     {
      "t": "inScene",
      "scene": "S"
     }
    ]
   },
   {
    "id": "rose",
    "name": "Rose",
    "pron": "She",
    "color": "#f2c14e",
    "role": "The Lead",
    "clue": "She was <b>alone with the scene-stealer</b>.",
    "tests": [
     {
      "t": "sceneCount",
      "n": 2
     }
    ]
   }
  ]
 },
 {
  "id": "high-noon-take-4",
  "title": "High Noon: Take 4",
  "genre": "Western",
  "level": "Easy",
  "generated": true,
  "size": 5,
  "sceneMap": [
   "SSSJJ",
   "SSSJJ",
   "MMMMM",
   "GGMBB",
   "GGMBB"
  ],
  "scenes": {
   "S": {
    "name": "The Saloon",
    "color": "#d9b38c",
    "label": [
     1,
     0,
     3
    ],
    "short": "Saloon"
   },
   "J": {
    "name": "The Jail",
    "color": "#b9bcc6",
    "label": [
     1,
     3,
     2
    ],
    "short": "Jail"
   },
   "M": {
    "name": "Main Street",
    "prep": "on",
    "color": "#e0cf9a",
    "label": [
     2,
     1,
     3
    ],
    "short": "Main Street"
   },
   "G": {
    "name": "The General Store",
    "color": "#b5cf9f",
    "label": [
     4,
     0,
     2
    ],
    "short": "General Store"
   },
   "B": {
    "name": "The Bank",
    "color": "#c9b3d9",
    "label": [
     4,
     3,
     2
    ],
    "short": "Bank"
   }
  },
  "objects": [
   {
    "kind": "piano",
    "label": "Piano",
    "icon": "🎹",
    "occupiable": false,
    "cells": [
     [
      0,
      0
     ]
    ]
   },
   {
    "kind": "cards",
    "label": "Card table",
    "icon": "🃏",
    "occupiable": false,
    "cells": [
     [
      0,
      2
     ]
    ]
   },
   {
    "kind": "stool",
    "label": "Stool",
    "icon": "🪑",
    "sit": true,
    "occupiable": true,
    "cells": [
     [
      1,
      1
     ]
    ]
   },
   {
    "kind": "bars",
    "label": "Cell bars",
    "icon": "⛓️",
    "occupiable": false,
    "cells": [
     [
      0,
      4
     ]
    ]
   },
   {
    "kind": "cot",
    "label": "Cot",
    "icon": "🛏️",
    "sit": true,
    "occupiable": true,
    "cells": [
     [
      1,
      4
     ]
    ]
   },
   {
    "kind": "horse",
    "label": "Horse",
    "icon": "🐎",
    "occupiable": false,
    "cells": [
     [
      2,
      1
     ]
    ]
   },
   {
    "kind": "barrel",
    "label": "Barrel",
    "icon": "🛢️",
    "occupiable": false,
    "cells": [
     [
      2,
      3
     ]
    ]
   },
   {
    "kind": "cactus",
    "label": "Cactus",
    "icon": "🌵",
    "occupiable": false,
    "cells": [
     [
      4,
      2
     ]
    ]
   },
   {
    "kind": "crate",
    "label": "Crate",
    "icon": "📦",
    "occupiable": false,
    "cells": [
     [
      3,
      0
     ]
    ]
   },
   {
    "kind": "rocker",
    "label": "Rocker",
    "icon": "💺",
    "sit": true,
    "occupiable": true,
    "cells": [
     [
      4,
      1
     ]
    ]
   },
   {
    "kind": "safe",
    "label": "Safe",
    "icon": "🔐",
    "occupiable": false,
    "cells": [
     [
      3,
      4
     ]
    ]
   }
  ],
  "lead": "rose",
  "actors": [
   {
    "id": "wyatt",
    "name": "Wyatt",
    "pron": "He",
    "color": "#8ec5f2",
    "clue": "He was <b>beside the cactus</b>.",
    "tests": [
     {
      "t": "beside",
      "kind": "cactus"
     }
    ]
   },
   {
    "id": "cal",
    "name": "Cal",
    "pron": "He",
    "color": "#b8e08a",
    "clue": "He was <b>beside the card table</b>.",
    "tests": [
     {
      "t": "beside",
      "kind": "cards"
     }
    ]
   },
   {
    "id": "belle",
    "name": "Belle",
    "pron": "She",
    "color": "#f29e8e",
    "clue": "She was in the <b>Bank</b> and exactly <b>one column stage left</b> of Wyatt.",
    "tests": [
     {
      "t": "inScene",
      "scene": "B"
     },
     {
      "t": "colOffset",
      "of": "wyatt",
      "d": 1
     }
    ]
   },
   {
    "id": "doc",
    "name": "Doc",
    "pron": "He",
    "color": "#c9a6f2",
    "clue": "He was in the <b>Jail</b>.",
    "tests": [
     {
      "t": "inScene",
      "scene": "J"
     }
    ]
   },
   {
    "id": "rose",
    "name": "Rose",
    "pron": "She",
    "color": "#f2c14e",
    "role": "The Lead",
    "clue": "She was <b>alone with the scene-stealer</b>.",
    "tests": [
     {
      "t": "sceneCount",
      "n": 2
     }
    ]
   }
  ]
 },
 {
  "id": "high-noon-take-5",
  "title": "High Noon: Take 5",
  "genre": "Western",
  "level": "Easy",
  "generated": true,
  "size": 5,
  "sceneMap": [
   "SSSJJ",
   "SSSJJ",
   "MMMMM",
   "GGMBB",
   "GGMBB"
  ],
  "scenes": {
   "S": {
    "name": "The Saloon",
    "color": "#d9b38c",
    "label": [
     1,
     0,
     3
    ],
    "short": "Saloon"
   },
   "J": {
    "name": "The Jail",
    "color": "#b9bcc6",
    "label": [
     1,
     3,
     2
    ],
    "short": "Jail"
   },
   "M": {
    "name": "Main Street",
    "prep": "on",
    "color": "#e0cf9a",
    "label": [
     2,
     1,
     3
    ],
    "short": "Main Street"
   },
   "G": {
    "name": "The General Store",
    "color": "#b5cf9f",
    "label": [
     4,
     0,
     2
    ],
    "short": "General Store"
   },
   "B": {
    "name": "The Bank",
    "color": "#c9b3d9",
    "label": [
     4,
     3,
     2
    ],
    "short": "Bank"
   }
  },
  "objects": [
   {
    "kind": "piano",
    "label": "Piano",
    "icon": "🎹",
    "occupiable": false,
    "cells": [
     [
      0,
      0
     ]
    ]
   },
   {
    "kind": "cards",
    "label": "Card table",
    "icon": "🃏",
    "occupiable": false,
    "cells": [
     [
      0,
      2
     ]
    ]
   },
   {
    "kind": "stool",
    "label": "Stool",
    "icon": "🪑",
    "sit": true,
    "occupiable": true,
    "cells": [
     [
      1,
      1
     ]
    ]
   },
   {
    "kind": "bars",
    "label": "Cell bars",
    "icon": "⛓️",
    "occupiable": false,
    "cells": [
     [
      0,
      4
     ]
    ]
   },
   {
    "kind": "cot",
    "label": "Cot",
    "icon": "🛏️",
    "sit": true,
    "occupiable": true,
    "cells": [
     [
      1,
      4
     ]
    ]
   },
   {
    "kind": "horse",
    "label": "Horse",
    "icon": "🐎",
    "occupiable": false,
    "cells": [
     [
      2,
      1
     ]
    ]
   },
   {
    "kind": "barrel",
    "label": "Barrel",
    "icon": "🛢️",
    "occupiable": false,
    "cells": [
     [
      2,
      3
     ]
    ]
   },
   {
    "kind": "cactus",
    "label": "Cactus",
    "icon": "🌵",
    "occupiable": false,
    "cells": [
     [
      4,
      2
     ]
    ]
   },
   {
    "kind": "crate",
    "label": "Crate",
    "icon": "📦",
    "occupiable": false,
    "cells": [
     [
      3,
      0
     ]
    ]
   },
   {
    "kind": "rocker",
    "label": "Rocker",
    "icon": "💺",
    "sit": true,
    "occupiable": true,
    "cells": [
     [
      4,
      1
     ]
    ]
   },
   {
    "kind": "safe",
    "label": "Safe",
    "icon": "🔐",
    "occupiable": false,
    "cells": [
     [
      3,
      4
     ]
    ]
   }
  ],
  "lead": "rose",
  "actors": [
   {
    "id": "wyatt",
    "name": "Wyatt",
    "pron": "He",
    "color": "#8ec5f2",
    "clue": "He was on <b>Main Street</b>.",
    "tests": [
     {
      "t": "inScene",
      "scene": "M"
     }
    ]
   },
   {
    "id": "cal",
    "name": "Cal",
    "pron": "He",
    "color": "#b8e08a",
    "clue": "He was <b>beside the horse</b> and exactly <b>one column stage right</b> of Doc.",
    "tests": [
     {
      "t": "beside",
      "kind": "horse"
     },
     {
      "t": "colOffset",
      "of": "doc",
      "d": -1
     }
    ]
   },
   {
    "id": "belle",
    "name": "Belle",
    "pron": "She",
    "color": "#f29e8e",
    "clue": "She was <b>beside the cell bars</b> and exactly <b>one column stage left</b> of Wyatt.",
    "tests": [
     {
      "t": "beside",
      "kind": "bars"
     },
     {
      "t": "colOffset",
      "of": "wyatt",
      "d": 1
     }
    ]
   },
   {
    "id": "doc",
    "name": "Doc",
    "pron": "He",
    "color": "#c9a6f2",
    "clue": "He was <b>sitting down</b> and in the <b>General Store</b>.",
    "tests": [
     {
      "t": "sitting"
     },
     {
      "t": "inScene",
      "scene": "G"
     }
    ]
   },
   {
    "id": "rose",
    "name": "Rose",
    "pron": "She",
    "color": "#f2c14e",
    "role": "The Lead",
    "clue": "She was <b>alone with the scene-stealer</b>.",
    "tests": [
     {
      "t": "sceneCount",
      "n": 2
     }
    ]
   }
  ]
 },
 {
  "id": "high-noon-take-6",
  "title": "High Noon: Take 6",
  "genre": "Western",
  "level": "Easy",
  "generated": true,
  "size": 5,
  "sceneMap": [
   "SSSJJ",
   "SSSJJ",
   "MMMMM",
   "GGMBB",
   "GGMBB"
  ],
  "scenes": {
   "S": {
    "name": "The Saloon",
    "color": "#d9b38c",
    "label": [
     1,
     0,
     3
    ],
    "short": "Saloon"
   },
   "J": {
    "name": "The Jail",
    "color": "#b9bcc6",
    "label": [
     1,
     3,
     2
    ],
    "short": "Jail"
   },
   "M": {
    "name": "Main Street",
    "prep": "on",
    "color": "#e0cf9a",
    "label": [
     2,
     1,
     3
    ],
    "short": "Main Street"
   },
   "G": {
    "name": "The General Store",
    "color": "#b5cf9f",
    "label": [
     4,
     0,
     2
    ],
    "short": "General Store"
   },
   "B": {
    "name": "The Bank",
    "color": "#c9b3d9",
    "label": [
     4,
     3,
     2
    ],
    "short": "Bank"
   }
  },
  "objects": [
   {
    "kind": "piano",
    "label": "Piano",
    "icon": "🎹",
    "occupiable": false,
    "cells": [
     [
      0,
      0
     ]
    ]
   },
   {
    "kind": "cards",
    "label": "Card table",
    "icon": "🃏",
    "occupiable": false,
    "cells": [
     [
      0,
      2
     ]
    ]
   },
   {
    "kind": "stool",
    "label": "Stool",
    "icon": "🪑",
    "sit": true,
    "occupiable": true,
    "cells": [
     [
      1,
      1
     ]
    ]
   },
   {
    "kind": "bars",
    "label": "Cell bars",
    "icon": "⛓️",
    "occupiable": false,
    "cells": [
     [
      0,
      4
     ]
    ]
   },
   {
    "kind": "cot",
    "label": "Cot",
    "icon": "🛏️",
    "sit": true,
    "occupiable": true,
    "cells": [
     [
      1,
      4
     ]
    ]
   },
   {
    "kind": "horse",
    "label": "Horse",
    "icon": "🐎",
    "occupiable": false,
    "cells": [
     [
      2,
      1
     ]
    ]
   },
   {
    "kind": "barrel",
    "label": "Barrel",
    "icon": "🛢️",
    "occupiable": false,
    "cells": [
     [
      2,
      3
     ]
    ]
   },
   {
    "kind": "cactus",
    "label": "Cactus",
    "icon": "🌵",
    "occupiable": false,
    "cells": [
     [
      4,
      2
     ]
    ]
   },
   {
    "kind": "crate",
    "label": "Crate",
    "icon": "📦",
    "occupiable": false,
    "cells": [
     [
      3,
      0
     ]
    ]
   },
   {
    "kind": "rocker",
    "label": "Rocker",
    "icon": "💺",
    "sit": true,
    "occupiable": true,
    "cells": [
     [
      4,
      1
     ]
    ]
   },
   {
    "kind": "safe",
    "label": "Safe",
    "icon": "🔐",
    "occupiable": false,
    "cells": [
     [
      3,
      4
     ]
    ]
   }
  ],
  "lead": "rose",
  "actors": [
   {
    "id": "wyatt",
    "name": "Wyatt",
    "pron": "He",
    "color": "#8ec5f2",
    "clue": "He was <b>beside the safe</b>.",
    "tests": [
     {
      "t": "beside",
      "kind": "safe"
     }
    ]
   },
   {
    "id": "cal",
    "name": "Cal",
    "pron": "He",
    "color": "#b8e08a",
    "clue": "He was <b>beside the cactus</b>.",
    "tests": [
     {
      "t": "beside",
      "kind": "cactus"
     }
    ]
   },
   {
    "id": "belle",
    "name": "Belle",
    "pron": "She",
    "color": "#f29e8e",
    "clue": "She was <b>beside the card table</b>.",
    "tests": [
     {
      "t": "beside",
      "kind": "cards"
     }
    ]
   },
   {
    "id": "doc",
    "name": "Doc",
    "pron": "He",
    "color": "#c9a6f2",
    "clue": "He was <b>alone</b> in his scene.",
    "tests": [
     {
      "t": "sceneCount",
      "n": 1
     }
    ]
   },
   {
    "id": "rose",
    "name": "Rose",
    "pron": "She",
    "color": "#f2c14e",
    "role": "The Lead",
    "clue": "She was <b>alone with the scene-stealer</b>.",
    "tests": [
     {
      "t": "sceneCount",
      "n": 2
     }
    ]
   }
  ]
 },
 {
  "id": "high-noon-take-7",
  "title": "High Noon: Take 7",
  "genre": "Western",
  "level": "Medium",
  "generated": true,
  "size": 5,
  "sceneMap": [
   "SSSJJ",
   "SSSJJ",
   "MMMMM",
   "GGMBB",
   "GGMBB"
  ],
  "scenes": {
   "S": {
    "name": "The Saloon",
    "color": "#d9b38c",
    "label": [
     1,
     0,
     3
    ],
    "short": "Saloon"
   },
   "J": {
    "name": "The Jail",
    "color": "#b9bcc6",
    "label": [
     1,
     3,
     2
    ],
    "short": "Jail"
   },
   "M": {
    "name": "Main Street",
    "prep": "on",
    "color": "#e0cf9a",
    "label": [
     2,
     1,
     3
    ],
    "short": "Main Street"
   },
   "G": {
    "name": "The General Store",
    "color": "#b5cf9f",
    "label": [
     4,
     0,
     2
    ],
    "short": "General Store"
   },
   "B": {
    "name": "The Bank",
    "color": "#c9b3d9",
    "label": [
     4,
     3,
     2
    ],
    "short": "Bank"
   }
  },
  "objects": [
   {
    "kind": "piano",
    "label": "Piano",
    "icon": "🎹",
    "occupiable": false,
    "cells": [
     [
      0,
      0
     ]
    ]
   },
   {
    "kind": "cards",
    "label": "Card table",
    "icon": "🃏",
    "occupiable": false,
    "cells": [
     [
      0,
      2
     ]
    ]
   },
   {
    "kind": "stool",
    "label": "Stool",
    "icon": "🪑",
    "sit": true,
    "occupiable": true,
    "cells": [
     [
      1,
      1
     ]
    ]
   },
   {
    "kind": "bars",
    "label": "Cell bars",
    "icon": "⛓️",
    "occupiable": false,
    "cells": [
     [
      0,
      4
     ]
    ]
   },
   {
    "kind": "cot",
    "label": "Cot",
    "icon": "🛏️",
    "sit": true,
    "occupiable": true,
    "cells": [
     [
      1,
      4
     ]
    ]
   },
   {
    "kind": "horse",
    "label": "Horse",
    "icon": "🐎",
    "occupiable": false,
    "cells": [
     [
      2,
      1
     ]
    ]
   },
   {
    "kind": "barrel",
    "label": "Barrel",
    "icon": "🛢️",
    "occupiable": false,
    "cells": [
     [
      2,
      3
     ]
    ]
   },
   {
    "kind": "cactus",
    "label": "Cactus",
    "icon": "🌵",
    "occupiable": false,
    "cells": [
     [
      4,
      2
     ]
    ]
   },
   {
    "kind": "crate",
    "label": "Crate",
    "icon": "📦",
    "occupiable": false,
    "cells": [
     [
      3,
      0
     ]
    ]
   },
   {
    "kind": "rocker",
    "label": "Rocker",
    "icon": "💺",
    "sit": true,
    "occupiable": true,
    "cells": [
     [
      4,
      1
     ]
    ]
   },
   {
    "kind": "safe",
    "label": "Safe",
    "icon": "🔐",
    "occupiable": false,
    "cells": [
     [
      3,
      4
     ]
    ]
   }
  ],
  "lead": "rose",
  "actors": [
   {
    "id": "wyatt",
    "name": "Wyatt",
    "pron": "He",
    "color": "#8ec5f2",
    "clue": "He was exactly <b>one column stage left</b> of Doc.",
    "tests": [
     {
      "t": "colOffset",
      "of": "doc",
      "d": 1
     }
    ]
   },
   {
    "id": "cal",
    "name": "Cal",
    "pron": "He",
    "color": "#b8e08a",
    "clue": "He was in the <b>same scene</b> as Belle.",
    "tests": [
     {
      "t": "sameScene",
      "of": "belle"
     }
    ]
   },
   {
    "id": "belle",
    "name": "Belle",
    "pron": "She",
    "color": "#f29e8e",
    "clue": "She was <b>beside the rocker</b> and exactly <b>one column stage right</b> of Cal.",
    "tests": [
     {
      "t": "colOffset",
      "of": "cal",
      "d": -1
     },
     {
      "t": "beside",
      "kind": "rocker"
     }
    ]
   },
   {
    "id": "doc",
    "name": "Doc",
    "pron": "He",
    "color": "#c9a6f2",
    "clue": "He was <b>beside the horse</b>.",
    "tests": [
     {
      "t": "beside",
      "kind": "horse"
     }
    ]
   },
   {
    "id": "rose",
    "name": "Rose",
    "pron": "She",
    "color": "#f2c14e",
    "role": "The Lead",
    "clue": "She was <b>alone with the scene-stealer</b>.",
    "tests": [
     {
      "t": "sceneCount",
      "n": 2
     }
    ]
   }
  ]
 },
 {
  "id": "high-noon-take-8",
  "title": "High Noon: Take 8",
  "genre": "Western",
  "level": "Medium",
  "generated": true,
  "size": 5,
  "sceneMap": [
   "SSSJJ",
   "SSSJJ",
   "MMMMM",
   "GGMBB",
   "GGMBB"
  ],
  "scenes": {
   "S": {
    "name": "The Saloon",
    "color": "#d9b38c",
    "label": [
     1,
     0,
     3
    ],
    "short": "Saloon"
   },
   "J": {
    "name": "The Jail",
    "color": "#b9bcc6",
    "label": [
     1,
     3,
     2
    ],
    "short": "Jail"
   },
   "M": {
    "name": "Main Street",
    "prep": "on",
    "color": "#e0cf9a",
    "label": [
     2,
     1,
     3
    ],
    "short": "Main Street"
   },
   "G": {
    "name": "The General Store",
    "color": "#b5cf9f",
    "label": [
     4,
     0,
     2
    ],
    "short": "General Store"
   },
   "B": {
    "name": "The Bank",
    "color": "#c9b3d9",
    "label": [
     4,
     3,
     2
    ],
    "short": "Bank"
   }
  },
  "objects": [
   {
    "kind": "piano",
    "label": "Piano",
    "icon": "🎹",
    "occupiable": false,
    "cells": [
     [
      0,
      0
     ]
    ]
   },
   {
    "kind": "cards",
    "label": "Card table",
    "icon": "🃏",
    "occupiable": false,
    "cells": [
     [
      0,
      2
     ]
    ]
   },
   {
    "kind": "stool",
    "label": "Stool",
    "icon": "🪑",
    "sit": true,
    "occupiable": true,
    "cells": [
     [
      1,
      1
     ]
    ]
   },
   {
    "kind": "bars",
    "label": "Cell bars",
    "icon": "⛓️",
    "occupiable": false,
    "cells": [
     [
      0,
      4
     ]
    ]
   },
   {
    "kind": "cot",
    "label": "Cot",
    "icon": "🛏️",
    "sit": true,
    "occupiable": true,
    "cells": [
     [
      1,
      4
     ]
    ]
   },
   {
    "kind": "horse",
    "label": "Horse",
    "icon": "🐎",
    "occupiable": false,
    "cells": [
     [
      2,
      1
     ]
    ]
   },
   {
    "kind": "barrel",
    "label": "Barrel",
    "icon": "🛢️",
    "occupiable": false,
    "cells": [
     [
      2,
      3
     ]
    ]
   },
   {
    "kind": "cactus",
    "label": "Cactus",
    "icon": "🌵",
    "occupiable": false,
    "cells": [
     [
      4,
      2
     ]
    ]
   },
   {
    "kind": "crate",
    "label": "Crate",
    "icon": "📦",
    "occupiable": false,
    "cells": [
     [
      3,
      0
     ]
    ]
   },
   {
    "kind": "rocker",
    "label": "Rocker",
    "icon": "💺",
    "sit": true,
    "occupiable": true,
    "cells": [
     [
      4,
      1
     ]
    ]
   },
   {
    "kind": "safe",
    "label": "Safe",
    "icon": "🔐",
    "occupiable": false,
    "cells": [
     [
      3,
      4
     ]
    ]
   }
  ],
  "lead": "rose",
  "actors": [
   {
    "id": "wyatt",
    "name": "Wyatt",
    "pron": "He",
    "color": "#8ec5f2",
    "clue": "He was <b>beside the safe</b>.",
    "tests": [
     {
      "t": "beside",
      "kind": "safe"
     }
    ]
   },
   {
    "id": "cal",
    "name": "Cal",
    "pron": "He",
    "color": "#b8e08a",
    "clue": "He was <b>beside the card table</b>.",
    "tests": [
     {
      "t": "beside",
      "kind": "cards"
     }
    ]
   },
   {
    "id": "belle",
    "name": "Belle",
    "pron": "She",
    "color": "#f29e8e",
    "clue": "She was exactly <b>one column stage right</b> of Rose.",
    "tests": [
     {
      "t": "colOffset",
      "of": "rose",
      "d": -1
     }
    ]
   },
   {
    "id": "doc",
    "name": "Doc",
    "pron": "He",
    "color": "#c9a6f2",
    "clue": "He was in the <b>Saloon</b>.",
    "tests": [
     {
      "t": "inScene",
      "scene": "S"
     }
    ]
   },
   {
    "id": "rose",
    "name": "Rose",
    "pron": "She",
    "color": "#f2c14e",
    "role": "The Lead",
    "clue": "She was <b>alone with the scene-stealer</b>.",
    "tests": [
     {
      "t": "sceneCount",
      "n": 2
     }
    ]
   }
  ]
 },
 {
  "id": "high-noon-take-9",
  "title": "High Noon: Take 9",
  "genre": "Western",
  "level": "Medium",
  "generated": true,
  "size": 5,
  "sceneMap": [
   "SSSJJ",
   "SSSJJ",
   "MMMMM",
   "GGMBB",
   "GGMBB"
  ],
  "scenes": {
   "S": {
    "name": "The Saloon",
    "color": "#d9b38c",
    "label": [
     1,
     0,
     3
    ],
    "short": "Saloon"
   },
   "J": {
    "name": "The Jail",
    "color": "#b9bcc6",
    "label": [
     1,
     3,
     2
    ],
    "short": "Jail"
   },
   "M": {
    "name": "Main Street",
    "prep": "on",
    "color": "#e0cf9a",
    "label": [
     2,
     1,
     3
    ],
    "short": "Main Street"
   },
   "G": {
    "name": "The General Store",
    "color": "#b5cf9f",
    "label": [
     4,
     0,
     2
    ],
    "short": "General Store"
   },
   "B": {
    "name": "The Bank",
    "color": "#c9b3d9",
    "label": [
     4,
     3,
     2
    ],
    "short": "Bank"
   }
  },
  "objects": [
   {
    "kind": "piano",
    "label": "Piano",
    "icon": "🎹",
    "occupiable": false,
    "cells": [
     [
      0,
      0
     ]
    ]
   },
   {
    "kind": "cards",
    "label": "Card table",
    "icon": "🃏",
    "occupiable": false,
    "cells": [
     [
      0,
      2
     ]
    ]
   },
   {
    "kind": "stool",
    "label": "Stool",
    "icon": "🪑",
    "sit": true,
    "occupiable": true,
    "cells": [
     [
      1,
      1
     ]
    ]
   },
   {
    "kind": "bars",
    "label": "Cell bars",
    "icon": "⛓️",
    "occupiable": false,
    "cells": [
     [
      0,
      4
     ]
    ]
   },
   {
    "kind": "cot",
    "label": "Cot",
    "icon": "🛏️",
    "sit": true,
    "occupiable": true,
    "cells": [
     [
      1,
      4
     ]
    ]
   },
   {
    "kind": "horse",
    "label": "Horse",
    "icon": "🐎",
    "occupiable": false,
    "cells": [
     [
      2,
      1
     ]
    ]
   },
   {
    "kind": "barrel",
    "label": "Barrel",
    "icon": "🛢️",
    "occupiable": false,
    "cells": [
     [
      2,
      3
     ]
    ]
   },
   {
    "kind": "cactus",
    "label": "Cactus",
    "icon": "🌵",
    "occupiable": false,
    "cells": [
     [
      4,
      2
     ]
    ]
   },
   {
    "kind": "crate",
    "label": "Crate",
    "icon": "📦",
    "occupiable": false,
    "cells": [
     [
      3,
      0
     ]
    ]
   },
   {
    "kind": "rocker",
    "label": "Rocker",
    "icon": "💺",
    "sit": true,
    "occupiable": true,
    "cells": [
     [
      4,
      1
     ]
    ]
   },
   {
    "kind": "safe",
    "label": "Safe",
    "icon": "🔐",
    "occupiable": false,
    "cells": [
     [
      3,
      4
     ]
    ]
   }
  ],
  "lead": "rose",
  "actors": [
   {
    "id": "wyatt",
    "name": "Wyatt",
    "pron": "He",
    "color": "#8ec5f2",
    "clue": "He was <b>beside the cactus</b> and <b>further upstage</b> than Cal.",
    "tests": [
     {
      "t": "upstageOf",
      "of": "cal"
     },
     {
      "t": "beside",
      "kind": "cactus"
     }
    ]
   },
   {
    "id": "cal",
    "name": "Cal",
    "pron": "He",
    "color": "#b8e08a",
    "clue": "He was <b>sitting down</b>.",
    "tests": [
     {
      "t": "sitting"
     }
    ]
   },
   {
    "id": "belle",
    "name": "Belle",
    "pron": "She",
    "color": "#f29e8e",
    "clue": "She was <b>alone</b> in her scene.",
    "tests": [
     {
      "t": "sceneCount",
      "n": 1
     }
    ]
   },
   {
    "id": "doc",
    "name": "Doc",
    "pron": "He",
    "color": "#c9a6f2",
    "clue": "He was exactly <b>one column stage left</b> of Wyatt.",
    "tests": [
     {
      "t": "colOffset",
      "of": "wyatt",
      "d": 1
     }
    ]
   },
   {
    "id": "rose",
    "name": "Rose",
    "pron": "She",
    "color": "#f2c14e",
    "role": "The Lead",
    "clue": "She was <b>alone with the scene-stealer</b>.",
    "tests": [
     {
      "t": "sceneCount",
      "n": 2
     }
    ]
   }
  ]
 },
 {
  "id": "high-noon-take-10",
  "title": "High Noon: Take 10",
  "genre": "Western",
  "level": "Hard",
  "generated": true,
  "size": 5,
  "sceneMap": [
   "SSSJJ",
   "SSSJJ",
   "MMMMM",
   "GGMBB",
   "GGMBB"
  ],
  "scenes": {
   "S": {
    "name": "The Saloon",
    "color": "#d9b38c",
    "label": [
     1,
     0,
     3
    ],
    "short": "Saloon"
   },
   "J": {
    "name": "The Jail",
    "color": "#b9bcc6",
    "label": [
     1,
     3,
     2
    ],
    "short": "Jail"
   },
   "M": {
    "name": "Main Street",
    "prep": "on",
    "color": "#e0cf9a",
    "label": [
     2,
     1,
     3
    ],
    "short": "Main Street"
   },
   "G": {
    "name": "The General Store",
    "color": "#b5cf9f",
    "label": [
     4,
     0,
     2
    ],
    "short": "General Store"
   },
   "B": {
    "name": "The Bank",
    "color": "#c9b3d9",
    "label": [
     4,
     3,
     2
    ],
    "short": "Bank"
   }
  },
  "objects": [
   {
    "kind": "piano",
    "label": "Piano",
    "icon": "🎹",
    "occupiable": false,
    "cells": [
     [
      0,
      0
     ]
    ]
   },
   {
    "kind": "cards",
    "label": "Card table",
    "icon": "🃏",
    "occupiable": false,
    "cells": [
     [
      0,
      2
     ]
    ]
   },
   {
    "kind": "stool",
    "label": "Stool",
    "icon": "🪑",
    "sit": true,
    "occupiable": true,
    "cells": [
     [
      1,
      1
     ]
    ]
   },
   {
    "kind": "bars",
    "label": "Cell bars",
    "icon": "⛓️",
    "occupiable": false,
    "cells": [
     [
      0,
      4
     ]
    ]
   },
   {
    "kind": "cot",
    "label": "Cot",
    "icon": "🛏️",
    "sit": true,
    "occupiable": true,
    "cells": [
     [
      1,
      4
     ]
    ]
   },
   {
    "kind": "horse",
    "label": "Horse",
    "icon": "🐎",
    "occupiable": false,
    "cells": [
     [
      2,
      1
     ]
    ]
   },
   {
    "kind": "barrel",
    "label": "Barrel",
    "icon": "🛢️",
    "occupiable": false,
    "cells": [
     [
      2,
      3
     ]
    ]
   },
   {
    "kind": "cactus",
    "label": "Cactus",
    "icon": "🌵",
    "occupiable": false,
    "cells": [
     [
      4,
      2
     ]
    ]
   },
   {
    "kind": "crate",
    "label": "Crate",
    "icon": "📦",
    "occupiable": false,
    "cells": [
     [
      3,
      0
     ]
    ]
   },
   {
    "kind": "rocker",
    "label": "Rocker",
    "icon": "💺",
    "sit": true,
    "occupiable": true,
    "cells": [
     [
      4,
      1
     ]
    ]
   },
   {
    "kind": "safe",
    "label": "Safe",
    "icon": "🔐",
    "occupiable": false,
    "cells": [
     [
      3,
      4
     ]
    ]
   }
  ],
  "lead": "rose",
  "actors": [
   {
    "id": "wyatt",
    "name": "Wyatt",
    "pron": "He",
    "color": "#8ec5f2",
    "clue": "He was <b>beside the cactus</b>.",
    "tests": [
     {
      "t": "beside",
      "kind": "cactus"
     }
    ]
   },
   {
    "id": "cal",
    "name": "Cal",
    "pron": "He",
    "color": "#b8e08a",
    "clue": "He was <b>sitting down</b>.",
    "tests": [
     {
      "t": "sitting"
     }
    ]
   },
   {
    "id": "belle",
    "name": "Belle",
    "pron": "She",
    "color": "#f29e8e",
    "clue": "She was exactly <b>one column stage left</b> of Rose and <b>alone</b> in her scene.",
    "tests": [
     {
      "t": "sceneCount",
      "n": 1
     },
     {
      "t": "colOffset",
      "of": "rose",
      "d": 1
     }
    ]
   },
   {
    "id": "doc",
    "name": "Doc",
    "pron": "He",
    "color": "#c9a6f2",
    "clue": "He was <b>closer to the audience</b> than Rose.",
    "tests": [
     {
      "t": "downstageOf",
      "of": "rose"
     }
    ]
   },
   {
    "id": "rose",
    "name": "Rose",
    "pron": "She",
    "color": "#f2c14e",
    "role": "The Lead",
    "clue": "She was <b>alone with the scene-stealer</b>.",
    "tests": [
     {
      "t": "sceneCount",
      "n": 2
     }
    ]
   }
  ]
 }
];
if (typeof module !== "undefined") module.exports = EXTRA_PUZZLES;
