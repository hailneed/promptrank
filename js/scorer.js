// Manuel prompt skorlama motoru

const SCORING_PATTERNS = {
  role: {
    patterns: [
      /sen bir .{2,30}(s[iıİI]n|ol|gibi davran)/i,
      /act as/i,
      /role.*:/i,
      /bir .{2,20} olarak/i,
      /uzman[ıi]/i,
      /deneyimli/i,
      /you are a/i,
      /senin görevin/i,
    ],
    weight: 14,
    dimension: "technical",
  },
  example: {
    patterns: [
      /örne[gğ][iı]n/i, /mesela/i, /example/i, /şöyle.*:/i, /for instance/i, /örnek.*:/i,
    ],
    weight: 10,
    dimension: "clarity",
  },
  format: {
    patterns: [
      /liste/i, /madde/i, /markdown/i, /json/i, /tablo/i, /başlık/i, /format/i, /template/i,
    ],
    weight: 11,
    dimension: "clarity",
  },
  constraint: {
    patterns: [
      /yapma/i, /kullanma/i, /sadece/i, /en fazla/i, /en az/i, /maksimum/i, /minimum/i, /geçmesin/i,
      /don't/i, /avoid/i, /only/i, /olmadan/i,
    ],
    weight: 10,
    dimension: "strategy",
  },
  stepByStep: {
    patterns: [
      /adım/i, /step/i, /aşama/i, /sırasıyla/i, /önce.*sonra/i, /1[\.\)]/, /ilk olarak/i, /ardından/i,
    ],
    weight: 11,
    dimension: "technical",
  },
  tone: {
    patterns: [
      /profesyonel/i, /samimi/i, /resmi/i, /eğlenceli/i, /ciddi/i, /tarz/i, /üslup/i, /tonda/i,
    ],
    weight: 8,
    dimension: "creativity",
  },
  audience: {
    patterns: [
      /hedef kitle/i, /kullanıcı/i, /müşteri/i, /yaş.*aras/i, /kitle/i, /persona/i,
    ],
    weight: 10,
    dimension: "strategy",
  },
  context: {
    patterns: [
      /bağlam/i, /context/i, /arka plan/i, /şu an/i, /mevcut durum/i,
    ],
    weight: 9,
    dimension: "clarity",
  },
  metrics: {
    patterns: [
      /metr[iı]k/i, /kpi/i, /ölç/i, /benchmark/i, /başarı kriter/i, /oran/i, /hedef.*\d/i,
    ],
    weight: 10,
    dimension: "strategy",
  },
  technical: {
    patterns: [
      /api/i, /database/i, /server/i, /cache/i, /latency/i, /microservice/i, /websocket/i,
      /sql/i, /scalab/i, /docker/i, /sharding/i,
    ],
    weight: 10,
    dimension: "technical",
  },
  creative: {
    patterns: [
      /yaratıcı/i, /creative/i, /farklı/i, /unique/i, /yenilikçi/i, /dikkat çek/i, /viral/i,
    ],
    weight: 8,
    dimension: "creativity",
  },
};

function scoreCustomPrompt(text) {
  if (!text || text.trim().length < 10) {
    return { clarity: 10, creativity: 10, technical: 10, strategy: 10 };
  }

  const dimensions = { clarity: 5, creativity: 5, technical: 5, strategy: 5 };

  for (const [, config] of Object.entries(SCORING_PATTERNS)) {
    for (const pattern of config.patterns) {
      if (pattern.test(text)) {
        dimensions[config.dimension] += config.weight;
        break;
      }
    }
  }

  // Uzunluk bonusu
  const wordCount = text.split(/\s+/).length;
  if (wordCount >= 15) dimensions.clarity += 6;
  if (wordCount >= 30) dimensions.clarity += 6;
  if (wordCount >= 45) dimensions.creativity += 5;
  if (wordCount >= 60) dimensions.technical += 5;

  // Yapılandırma bonusu
  const lineCount = text.split(/\n/).filter((l) => l.trim()).length;
  if (lineCount >= 3) dimensions.clarity += 8;
  if (lineCount >= 5) dimensions.technical += 6;

  // Soru sorma
  const questionCount = (text.match(/\?/g) || []).length;
  if (questionCount > 0) dimensions.creativity += questionCount * 3;

  // Normalize 0-100
  for (const dim of Object.keys(dimensions)) {
    dimensions[dim] = Math.min(100, Math.max(0, dimensions[dim]));
  }

  return dimensions;
}
