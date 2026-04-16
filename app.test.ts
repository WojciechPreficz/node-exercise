import { EventParser, matches, parseMatches, matchesParsed } from './app';

describe('EventParser', () => {
  const parser = new EventParser();

  test('parses soccer match', () => {
    expect(parser.parse(matches[0])).toEqual({
      name: 'Chelsea - Arsenal',
      score: '2:1',
    });
  });

  test('parses volleyball match with main score string', () => {
    expect(parser.parse(matches[1])).toEqual({
      name: 'Germany - France',
      score: 'Main score: 3:0 (set1 25:23, set2 25:19, set3 25:21)',
    });
  });

  test('parses basketball match into flattened score', () => {
    expect(parser.parse(matches[3])).toEqual({
      name: 'GKS Tychy - GKS Katowice',
      score: '9:7,2:1,5:3,9:9',
    });
  });

  test('parses tennis match with set details', () => {
    expect(parser.parse(matches[4])).toEqual({
      name: 'Maria Sharapova vs Serena Williams',
      score: 'Main score: 2:1 (set1 7:6, set2 6:3, set3 6:7)',
    });
  });

  test('skips unsupported sports', () => {
    expect(parser.parse(matches[5])).toBeNull();
  });

  test('parseMatches returns only valid parsed matches', () => {
    expect(parseMatches(matches)).toHaveLength(5);
    expect(matchesParsed).toEqual(parseMatches(matches));
  });
});
