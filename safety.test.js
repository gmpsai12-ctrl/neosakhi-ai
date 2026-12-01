const test=require('node:test');
const assert=require('node:assert/strict');
const {classify,topics}=require('./public/knowledge');
for(const phrase of ['baby fever undi','not feeding','difficulty breathing','జ్వరం','बुखार','seizure']){
 test('urgent: '+phrase,()=>assert.equal(classify(phrase,0).urgent,true));
}
test('routine feeding',()=>assert.equal(classify('breast milk',0).text,topics[0].answer[0]));
test('unknown is not reassurance',()=>assert.match(classify('xyz',0).text,/cannot safely/));
