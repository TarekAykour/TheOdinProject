
const name = require('./sum');
const sum = require('./sum')


test('checks if name is valid', ()=> {
    expect(name('jason')).toBe('jason')
});