import test from 'node:test';import assert from 'node:assert/strict';import {parseM3U,exportM3U,readTags} from '../src/library.js';
test('M3U parses local filenames and ignores comments and remote URLs',()=>{assert.deepEqual(parseM3U('#EXTM3U\n#EXTINF:180,Track\nMusic\\song.mp3\nhttps://example.com/remote.mp3\nother.ogg\n'),['song.mp3','other.ogg'])});
test('M3U export retains track order and names',()=>{const tracks=[{file:{name:'one.mp3'},artist:'Artist',title:'Song'},{file:{name:'two.ogg'},title:'Other'}];const out=exportM3U(tracks);assert.ok(out.startsWith('#EXTM3U'));assert.deepEqual(parseM3U(out),['one.mp3','two.ogg'])});
test('non-MP3 file metadata is skipped safely',async()=>{assert.deepEqual(await readTags({name:'test.wav'}),{})});

test('ID3v1 metadata reads local title and artist',async()=>{const bytes=new Uint8Array(256);bytes.set(new TextEncoder().encode('TAG'),128);bytes.set(new TextEncoder().encode('Example Song'),131);bytes.set(new TextEncoder().encode('Example Artist'),161);const file=new Blob([bytes]);Object.defineProperty(file,'name',{value:'example.mp3'});const tags=await readTags(file);assert.equal(tags.title,'Example Song');assert.equal(tags.artist,'Example Artist')});
test('empty M3U has no entries',()=>{assert.deepEqual(parseM3U('#EXTM3U\n#EXTINF:10,Nothing\n'),[])});
