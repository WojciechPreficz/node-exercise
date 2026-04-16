type SupportedSport = 'soccer' | 'volleyball' | 'handball' | 'basketball' | 'tennis';

type BasketballScore = [string, string][];

type MatchWithScore<S extends SupportedSport, Score> = {
  sport: S;
  participant1: string;
  participant2: string;
  score: Score;
};

type SoccerMatch = MatchWithScore<'soccer', string>;

type VolleyballMatch = MatchWithScore<'volleyball', string>;

type HandballMatch = MatchWithScore<'handball', string>;

type BasketballMatch = MatchWithScore<'basketball', BasketballScore>;

type TennisMatch = MatchWithScore<'tennis', string>;

type UnsupportedMatch = {
  sport: string;
  participant1?: string;
  participant2?: string;
  score?: unknown;
};

type Match = SoccerMatch | VolleyballMatch | HandballMatch | BasketballMatch | TennisMatch | UnsupportedMatch;

export type ParsedMatch = {
  name: string;
  score: string;
};

export const matches: Match[] = [
  {
    sport: 'soccer',
    participant1: 'Chelsea',
    participant2: 'Arsenal',
    score: '2:1',
  },
  {
    sport: 'volleyball',
    participant1: 'Germany',
    participant2: 'France',
    score: '3:0,25:23,25:19,25:21',
  },
  {
    sport: 'handball',
    participant1: 'Pogoń Szczecin',
    participant2: 'Azoty Puławy',
    score: '34:26',
  },
  {
    sport: 'basketball',
    participant1: 'GKS Tychy',
    participant2: 'GKS Katowice',
    score: [
      ['9:7', '2:1'],
      ['5:3', '9:9'],
    ],
  },
  {
    sport: 'tennis',
    participant1: 'Maria Sharapova',
    participant2: 'Serena Williams',
    score: '2:1,7:6,6:3,6:7',
  },
  {
    sport: 'ski jumping',
  },
];

export class EventParser {
  private nameFormatters: Record<SupportedSport, (match: Match) => string>;
  private scoreFormatters: Record<SupportedSport, (match: Match) => string | null>;

  constructor() {
    this.nameFormatters = {
      soccer: ({ participant1, participant2 }) => `${participant1} - ${participant2}`,
      volleyball: ({ participant1, participant2 }) => `${participant1} - ${participant2}`,
      basketball: ({ participant1, participant2 }) => `${participant1} - ${participant2}`,
      tennis: ({ participant1, participant2 }) => `${participant1} vs ${participant2}`,
      handball: ({ participant1, participant2 }) => `${participant1} vs ${participant2}`,
    };

    this.scoreFormatters = {
      soccer: ({ score }) => (typeof score === 'string' ? score : null),
      handball: ({ score }) => (typeof score === 'string' ? score : null),
      basketball: ({ score }) => this.formatBasketballScore(score),
      tennis: ({ score }) => this.formatMainScore(score),
      volleyball: ({ score }) => this.formatMainScore(score),
    };
  }

  makeEventName(match: Match): string | null {
    if (!this.isSupportedSport(match.sport)) {
      return null;
    }

    const formatter = this.nameFormatters[match.sport];
    return formatter ? formatter(match) : null;
  }

  formatScore(match: Match): string | null {
    if (!this.isSupportedSport(match.sport)) {
      return null;
    }

    const formatter = this.scoreFormatters[match.sport];
    return formatter ? formatter(match) : null;
  }

  formatBasketballScore(score: unknown): string | null {
    if (!Array.isArray(score)) {
      return null;
    }

    return score.flat().join(',');
  }

  formatMainScore(score: unknown): string | null {
    if (typeof score !== 'string') {
      return null;
    }

    const segments = score.split(',');
    if (segments.length < 4) {
      return null;
    }

    const [mainScore, set1, set2, set3] = segments;
    return `Main score: ${mainScore} (set1 ${set1}, set2 ${set2}, set3 ${set3})`;
  }

  parse(match: Match): ParsedMatch | null {
    if (!match || typeof match.sport !== 'string') {
      return null;
    }

    const name = this.makeEventName(match);
    const score = this.formatScore(match);

    return name && score ? { name, score } : null;
  }

  private isSupportedSport(sport: string): sport is SupportedSport {
    return ['soccer', 'volleyball', 'handball', 'basketball', 'tennis'].includes(sport);
  }
}

export function parseMatches(matchList: Match[]): ParsedMatch[] {
  const parser = new EventParser();
  return matchList
    .map((match) => parser.parse(match))
    .filter((parsed): parsed is ParsedMatch => parsed !== null);
}

export const matchesParsed = parseMatches(matches);

export function main() {
  console.log(matchesParsed);
}

if (require.main === module) {
  main();
}
