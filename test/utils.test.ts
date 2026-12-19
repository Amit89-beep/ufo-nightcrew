import { describe, it, expect } from 'vitest';
import {
  isRelative,
  hasProtocol,
  isScriptProtocol,
  hasTrailingSlash,
  withoutTrailingSlash,
  withTrailingSlash,
  hasLeadingSlash,
  withoutLeadingSlash,
  withLeadingSlash,
  cleanDoubleSlashes,
  withBase,
  withoutBase,
  withQuery,
  filterQuery,
  getQuery,
  isEmptyURL,
  isNonEmptyURL,
  joinURL,
  joinRelativeURL,
  withHttp,
  withHttps,
  withoutProtocol,
  withProtocol,
  normalizeURL,
  resolveURL,
  isSamePath,
  isEqual,
  withFragment,
  withoutFragment,
  withoutHost,
} from '../src/utils';

describe('utils', () => {
  it('isRelative', () => {
    expect(isRelative('./foo')).toBe(true);
    expect(isRelative('../foo')).toBe(true);
    expect(isRelative('foo')).toBe(false);
  });

  it('hasProtocol', () => {
    expect(hasProtocol('https://example.com')).toBe(true);
    expect(hasProtocol('//example.com')).toBe(false);
    expect(hasProtocol('//example.com', { acceptRelative: true })).toBe(true);
    expect(hasProtocol('data:text/plain')).toBe(true);
    expect(hasProtocol('data:text/plain', { strict: true })).toBe(false);
  });

  it('isScriptProtocol', () => {
    expect(isScriptProtocol('javascript:')).toBe(true);
    expect(isScriptProtocol('data:')).toBe(true);
    expect(isScriptProtocol('blob:')).toBe(true);
    expect(isScriptProtocol('vbscript:')).toBe(true);
    expect(isScriptProtocol('https:')).toBe(false);
  });

  it('hasTrailingSlash', () => {
    expect(hasTrailingSlash('/foo/')).toBe(true);
    expect(hasTrailingSlash('/foo')).toBe(false);
    expect(hasTrailingSlash('/foo?query=true', true)).toBe(false);
    expect(hasTrailingSlash('/foo/?query=true', true)).toBe(true);
  });

  it('withoutTrailingSlash', () => {
    expect(withoutTrailingSlash('/foo/')).toBe('/foo');
    expect(withoutTrailingSlash('/path/?query=true', true)).toBe('/path?query=true');
  });

  it('withTrailingSlash', () => {
    expect(withTrailingSlash('/foo')).toBe('/foo/');
    expect(withTrailingSlash('/path?query=true', true)).toBe('/path/?query=true');
  });

  it('hasLeadingSlash', () => {
    expect(hasLeadingSlash('/foo')).toBe(true);
    expect(hasLeadingSlash('foo')).toBe(false);
  });

  it('withoutLeadingSlash', () => {
    expect(withoutLeadingSlash('/foo')).toBe('foo');
    expect(withoutLeadingSlash('foo')).toBe('foo');
  });

  it('withLeadingSlash', () => {
    expect(withLeadingSlash('foo')).toBe('/foo');
    expect(withLeadingSlash('/foo')).toBe('/foo');
  });

  it('cleanDoubleSlashes', () => {
    expect(cleanDoubleSlashes('//foo//bar//')).toBe('/foo/bar/');
    expect(cleanDoubleSlashes('http://example.com/analyze//http://localhost:3000//')).toBe('http://example.com/analyze/http://localhost:3000/');
  });

  it('withBase', () => {
    expect(withBase('/foo/bar', '/foo')).toBe('/foo/bar');
    expect(withBase('/foo/bar', '/baz')).toBe('/baz/foo/bar');
  });

  it('withoutBase', () => {
    expect(withoutBase('/foo/bar', '/foo')).toBe('/bar');
  });

  it('withQuery', () => {
    expect(withQuery('/foo?page=a', { token: 'secret' })).toBe('/foo?page=a&token=secret');
  });

  it('filterQuery', () => {
    expect(filterQuery('/foo?bar=1&baz=2', (key) => key !== 'bar')).toBe('/foo?baz=2');
  });

  it('getQuery', () => {
    expect(getQuery('http://foo.com/foo?test=123&unicode=%E5%A5%BD')).toEqual({ test: '123', unicode: '好' });
  });

  it('isEmptyURL', () => {
    expect(isEmptyURL('')).toBe(true);
    expect(isEmptyURL('/')).toBe(true);
    expect(isEmptyURL('/foo')).toBe(false);
  });

  it('isNonEmptyURL', () => {
    expect(isNonEmptyURL('')).toBe(false);
    expect(isNonEmptyURL('/')).toBe(false);
    expect(isNonEmptyURL('/foo')).toBe(true);
  });

  it('joinURL', () => {
    expect(joinURL('a', '/b', '/c')).toBe('a/b/c');
  });

  it('joinRelativeURL', () => {
    expect(joinRelativeURL('/a', '../b', './c')).toBe('/b/c');
  });

  it('withHttp', () => {
    expect(withHttp('https://example.com')).toBe('http://example.com');
  });

  it('withHttps', () => {
    expect(withHttps('http://example.com')).toBe('https://example.com');
  });

  it('withoutProtocol', () => {
    expect(withoutProtocol('http://example.com')).toBe('example.com');
  });

  it('withProtocol', () => {
    expect(withProtocol('http://example.com', 'ftp://')).toBe('ftp://example.com');
  });

  it('normalizeURL', () => {
    expect(normalizeURL('test?query=123 123#hash, test')).toBe('test?query=123+123#hash,%20test');
  });

  it('resolveURL', () => {
    expect(resolveURL('http://foo.com/foo?test=123#token', 'bar', 'baz')).toBe('http://foo.com/foo/bar/baz?test=123#token');
  });

  it('isSamePath', () => {
    expect(isSamePath('/foo', '/foo/')).toBe(true);
  });

  it('isEqual', () => {
    expect(isEqual('/foo', 'foo')).toBe(true);
    expect(isEqual('foo/', 'foo')).toBe(true);
    expect(isEqual('/foo bar', '/foo%20bar')).toBe(true);
  });

  it('withFragment', () => {
    expect(withFragment('/foo', 'bar')).toBe('/foo#bar');
    expect(withFragment('/foo#bar', 'baz')).toBe('/foo#baz');
  });

  it('withoutFragment', () => {
    expect(withoutFragment('http://example.com/foo?q=123#bar')).toBe('http://example.com/foo?q=123');
  });

  it('withoutHost', () => {
    expect(withoutHost('http://example.com/foo?q=123#bar')).toBe('/foo?q=123#bar');
  });
});
