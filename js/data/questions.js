// Quiz data: domains, per-domain emojis, ranking weights, and the question bank.
// Exposed as globals so the quiz component can read them without a build step.

window.QUIZ_DOMAINS = ['Engineer', 'Freeform', 'Simulationist', 'Procedural', 'Storyteller'];

window.QUIZ_EMOJIS = {
  Engineer: '⚙️',
  Freeform: '🎭',
  Simulationist: '🌍',
  Procedural: '🎲',
  Storyteller: '📖'
};

// Points awarded by rank position (1st, 2nd, 3rd, 4th, 5th).
window.QUIZ_RANKINGS = [7, 5, 3, 1, 0];

window.QUIZ_QUESTIONS = [
  { q: "When prepping a session, what comes first?", a: {
    Engineer: "Designing balanced encounters with clear mechanical challenges.",
    Freeform: "A loose vibe and a few NPCs—I'll improvise the rest.",
    Simulationist: "Mapping the world's logic so events unfold believably.",
    Procedural: "Random tables, generators, and structured prep tools.",
    Storyteller: "A compelling narrative arc with emotional beats."
  }},
  { q: "A player tries something the rules don't cover. You...", a: {
    Engineer: "Invent a fair sub-system on the spot using existing math.",
    Freeform: "Say 'sure, roll something' and move on.",
    Simulationist: "Reason from how the world works and adjudicate accordingly.",
    Procedural: "Consult a relevant table or oracle to determine the outcome.",
    Storyteller: "Allow whatever serves the story best."
  }},
  { q: "Your favorite kind of session is one where...", a: {
    Engineer: "Players cleverly exploit the game's systems.",
    Freeform: "Everyone is laughing and surprising each other.",
    Simulationist: "The world feels real and consequences matter.",
    Procedural: "The dice and tables generate something unexpected.",
    Storyteller: "A character has a powerful emotional moment."
  }},
  { q: "How do you handle character death?", a: {
    Engineer: "If the math says they died, they died.",
    Freeform: "Whatever feels right in the moment.",
    Simulationist: "Death is real if the situation logically warrants it.",
    Procedural: "Roll on the death/injury table.",
    Storyteller: "Only if it serves the narrative arc."
  }},
  { q: "Which sounds most appealing as a GM tool?", a: {
    Engineer: "An encounter-balancer spreadsheet.",
    Freeform: "A blank notebook.",
    Simulationist: "A detailed wiki of world lore and physics.",
    Procedural: "A massive book of random tables.",
    Storyteller: "A list of story beats and character arcs."
  }},
  { q: "An NPC's reaction to the players is decided by...", a: {
    Engineer: "A reaction roll modified by Charisma.",
    Freeform: "Whatever feels true in the moment.",
    Simulationist: "Their personality, history, and current situation.",
    Procedural: "A reaction table I rolled on.",
    Storyteller: "Whatever pushes the story forward."
  }},
  { q: "How important are rules to your games?", a: {
    Engineer: "Critical—the rules ARE the game.",
    Freeform: "Minimal—they get in the way.",
    Simulationist: "Important when they model reality well.",
    Procedural: "I love clear procedures and structured turns.",
    Storyteller: "Useful as long as they don't disrupt the story."
  }},
  { q: "You're stuck for an idea mid-session. You...", a: {
    Engineer: "Pull up a stat block and build a tactical situation.",
    Freeform: "Throw out something weird and see what sticks.",
    Simulationist: "Ask: what would logically be happening here right now?",
    Procedural: "Roll on an oracle or random encounter table.",
    Storyteller: "Introduce a complication that ties to a character's backstory."
  }},
  { q: "What kind of map do you prefer?", a: {
    Engineer: "Tactical battle grid with measured distances.",
    Freeform: "Sketches on a napkin—or none at all.",
    Simulationist: "Detailed hex maps with terrain and ecology.",
    Procedural: "A pointcrawl with numbered locations to roll on.",
    Storyteller: "An evocative illustration of key dramatic locations."
  }},
  { q: "A player asks 'what do I see?' You...", a: {
    Engineer: "List things relevant to combat positioning.",
    Freeform: "Riff something atmospheric and quick.",
    Simulationist: "Describe what's actually there given the world's logic.",
    Procedural: "Check my prepped room key and read it out.",
    Storyteller: "Highlight details that foreshadow upcoming story beats."
  }},
  { q: "Loot and rewards should be...", a: {
    Engineer: "Mechanically interesting and balanced for the level.",
    Freeform: "Fun stuff I make up on the fly.",
    Simulationist: "Whatever the inhabitants would plausibly own.",
    Procedural: "Rolled on a treasure table.",
    Storyteller: "Meaningful items tied to characters or themes."
  }},
  { q: "Your dream campaign is...", a: {
    Engineer: "A tightly tuned dungeon crawl with clever puzzles.",
    Freeform: "An open sandbox where anything can happen.",
    Simulationist: "A living world the players explore and affect.",
    Procedural: "A hexcrawl driven by random encounters and events.",
    Storyteller: "An epic saga with deep character arcs."
  }},
  { q: "When players go off the rails, you...", a: {
    Engineer: "Re-skin the encounters you prepped to fit.",
    Freeform: "Embrace it—improvising is the best part.",
    Simulationist: "Let the world react naturally to their choices.",
    Procedural: "Generate new content with your tables.",
    Storyteller: "Steer them gently back to the story threads."
  }},
  { q: "Initiative in combat should be...", a: {
    Engineer: "A precise system that rewards tactical play.",
    Freeform: "Loose—we go in whatever order makes sense.",
    Simulationist: "Based on what's plausible given the situation.",
    Procedural: "A clear, repeatable turn structure everyone follows.",
    Storyteller: "Whatever creates the most dramatic pacing."
  }},
  { q: "After a great session, you feel best when...", a: {
    Engineer: "The mechanical challenges worked perfectly.",
    Freeform: "Everyone surprised themselves and had fun.",
    Simulationist: "The world felt real and alive.",
    Procedural: "The procedures generated emergent stories.",
    Storyteller: "Players were moved by what their characters experienced."
  }},
];
