import test from 'node:test';import assert from 'node:assert/strict';import {parseM3U,exportM3U,readTags} from '../src/library.js';
test('M3U parses local filenames and ignores comments and remote URLs',()=>{assert.deepEqual(parseM3U('#EXTM3U\n#EXTINF:180,Track\nMusic\\song.mp3\nhttps://example.com/remote.mp3\nother.ogg\n'),['song.mp3','other.ogg'])});
test('M3U export retains track order and names',()=>{const tracks=[{file:{name:'one.mp3'},artist:'Artist',title:'Song'},{file:{name:'two.ogg'},title:'Other'}];const out=exportM3U(tracks);assert.ok(out.startsWith('#EXTM3U'));assert.deepEqual(parseM3U(out),['one.mp3','two.ogg'])});
test('non-MP3 file metadata is skipped safely',async()=>{assert.deepEqual(await readTags({name:'test.wav'}),{})});
