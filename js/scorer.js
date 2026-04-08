const SCORING_PATTERNS = {
  role: {
    patterns: [/sen bir .{2,40}(sin|ol|gibi davran)/i, /you are a/i, /act as/i, /role\s*:/i, /as a(n)? /i, /uzman/i, /deneyimli/i],
    weight: 12,
    dimension: 'technical',
  },
  context: {
    patterns: [/context/i, /background/i, /baglam/i, /arka plan/i, /current situation/i, /mevcut durum/i],
    weight: 10,
    dimension: 'clarity',
  },
  audience: {
    patterns: [/target audience/i, /hedef kitle/i, /persona/i, /customer/i, /kullanici/i, /musteri/i],
    weight: 10,
    dimension: 'strategy',
  },
  format: {
    patterns: [/json/i, /markdown/i, /table/i, /tablo/i, /bullet/i, /madde/i, /format/i, /template/i, /schema/i],
    weight: 11,
    dimension: 'clarity',
  },
  constraints: {
    patterns: [/under \d+/i, /less than/i, /at most/i, /only/i, /avoid/i, /do not/i, /sinir/i, /en fazla/i, /sadece/i, /yapma/i],
    weight: 10,
    dimension: 'strategy',
  },
  steps: {
    patterns: [/step by step/i, /steps/i, /adim adim/i, /once.*sonra/i, /1[\.)]/, /2[\.)]/, /first.*then/i],
    weight: 10,
    dimension: 'technical',
  },
  examples: {
    patterns: [/example/i, /for example/i, /ornek/i, /mesela/i, /for instance/i],
    weight: 8,
    dimension: 'clarity',
  },
  successCriteria: {
    patterns: [/success criteria/i, /kpi/i, /metric/i, /benchmark/i, /basari kriter/i, /goal/i, /hedef/i],
    weight: 11,
    dimension: 'strategy',
  },
  reasoning: {
    patterns: [/explain your reasoning/i, /show your reasoning/i, /justify/i, /gerekcelendir/i, /nedenini acikla/i, /trade-?off/i],
    weight: 8,
    dimension: 'technical',
  },
  verification: {
    patterns: [/verify/i, /double-check/i, /validate/i, /sanity check/i, /kontrol et/i, /dogrula/i],
    weight: 9,
    dimension: 'technical',
  },
  tone: {
    patterns: [/tone/i, /voice/i, /professional/i, /friendly/i, /samimi/i, /profesyonel/i, /resmi/i],
    weight: 7,
    dimension: 'creativity',
  },
  creativity: {
    patterns: [/creative/i, /original/i, /unique/i, /yaratici/i, /farkli/i, /viral/i],
    weight: 8,
    dimension: 'creativity',
  },
  technicalDepth: {
    patterns: [/api/i, /database/i, /sql/i, /redis/i, /websocket/i, /latency/i, /cache/i, /microservice/i, /docker/i, /sharding/i],
    weight: 11,
    dimension: 'technical',
  },
  edgeCases: {
    patterns: [/edge case/i, /failure mode/i, /fallback/i, /risks/i, /risk/i, /hata durumu/i, /istisna/i],
    weight: 9,
    dimension: 'strategy',
  },
  outputQuality: {
    patterns: [/concise/i, /clear/i, /structured/i, /brief/i, /net/i, /kisa/i, /yapilandirilmis/i],
    weight: 8,
    dimension: 'clarity',
  },
};

function scoreCustomPrompt(text) {
  if (!text || text.trim().length < 10) {
    return { clarity: 10, creativity: 10, technical: 10, strategy: 10 };
  }

  const dimensions = { clarity: 8, creativity: 8, technical: 8, strategy: 8 };
  const normalizedText = text.trim();

  for (const config of Object.values(SCORING_PATTERNS)) {
    for (const pattern of config.patterns) {
      if (pattern.test(normalizedText)) {
        dimensions[config.dimension] += config.weight;
        break;
      }
    }
  }

  const wordCount = normalizedText.split(/\s+/).filter(Boolean).length;
  if (wordCount >= 15) dimensions.clarity += 5;
  if (wordCount >= 30) dimensions.strategy += 5;
  if (wordCount >= 45) dimensions.technical += 5;
  if (wordCount >= 60) dimensions.creativity += 4;

  const lineCount = normalizedText.split(/\n/).filter((line) => line.trim()).length;
  if (lineCount >= 3) dimensions.clarity += 7;
  if (lineCount >= 5) dimensions.technical += 6;

  const hasColonStructure = /:\s*\n|:\s*[^\n]+/m.test(normalizedText);
  const hasBulletStructure = /^[-*]\s|^\d+[.)]\s/m.test(normalizedText);
  if (hasColonStructure) dimensions.clarity += 4;
  if (hasBulletStructure) dimensions.clarity += 5;

  const questionCount = (normalizedText.match(/\?/g) || []).length;
  if (questionCount >= 1) dimensions.creativity += Math.min(6, questionCount * 2);

  for (const dim of Object.keys(dimensions)) {
    dimensions[dim] = Math.min(100, Math.max(0, dimensions[dim]));
  }

  return dimensions;
}

function getPromptFramework() {
  return [
    'State the role clearly',
    'Add concrete context',
    'Define the target audience or user',
    'Specify the output format',
    'Set constraints and limits',
    'Include success criteria or metrics',
    'Ask for reasoning, checks, or trade-offs when needed',
    'Mention edge cases or failure modes for complex tasks',
  ];
}
