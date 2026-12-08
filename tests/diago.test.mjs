import test from 'node:test';
import assert from 'node:assert/strict';
import {diagoTarot,diagoReplies,diagoHoroscope} from '../src/diago.mjs';
test('Diago has 26 complete three-part readings and topic-specific responses',()=>{assert.equal(diagoTarot.length,26);assert.ok(diagoTarot.every(x=>x.length===3&&x.every(Boolean)));assert.notDeepEqual(diagoReplies('¿tendré pareja?'),diagoReplies('¿aprobaré el semestre?'));assert.ok(diagoHoroscope.length>10);});
