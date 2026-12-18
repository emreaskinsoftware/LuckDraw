import test from 'node:test'
import assert from 'node:assert/strict'
import {pick,list} from './src/draw.mjs'
test('Boş satırlar ve yinelenen isimler',()=>{assert.deepEqual(list(['Ece'],'Ece, Ali\n\nCan',false),['Ece','Ali','Can']);assert.deepEqual(list(['Can'],' Can ',true),['Can','Can'])})
test('Geçersiz boyut ve tek bilet',()=>{for(const i of [0,-1,2.4,5001]) assert.throws(()=>pick(i));assert.equal(pick(1),0)})
test('Kazanan indeksi liste sınırında',()=>{for(let n=2;n<5000;n+=3){const i=pick(n);assert.ok(i>=0&&i<n&&Number.isInteger(i))}})