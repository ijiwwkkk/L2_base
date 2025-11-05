// 1.Two cube sums
function hasTwoCubeSums(n) {
	const comb = [];
  const max = Math.floor(Math.cbrt(n));
  for(let i = 1; i <= max; i++){
    for(let j = i + 1; j <= max; j++){
      if(i ** 3 + j ** 3 === n){
        comb.push([i,j]);
        if(comb.length === 2){
          return true;
        }
      }
    }
  }
  return false;
}

// 2.IPv4 Parser
function ipv4Parser(ip, mask){
  const ipNums = ip.split('.').map(Number);
  const maskNums = mask.split('.').map(Number);
  const net = [];
  const host = [];
  for (let i = 0; i < 4; i++) {
    net[i] = ipNums[i] & maskNums[i];
    host[i] = ipNums[i] - net[i];
  }
  return [net.join('.'), host.join('.')];
}

// 3.What century is it?
function whatCentury(year)
{
  let century = Math.ceil(year / 100);
  let lastTwo = century % 100;
  let last = century % 10;
  if(lastTwo >= 11 && lastTwo <= 13){
    return century + 'th';
  }
  if(last === 1){
    return century + 'st';
  }
  if(last === 2){
    return century + 'nd';
  }
  if(last === 3){
    return century + 'rd';
  }
  return century + 'th';
}

// 4.Find the missing term in an Arithmetic Progression
function findMissing(list) {  
  const d1 = list[1] - list[0];
  const d2 = list[2] - list[1];
  const step = Math.min(d1,d2);
  for(let i = 1; i < list.length; i++){
    if(list[i] - list[i - 1] !== step){
      return list[i - 1] + step;
    }
  }
}

// 5.Primes in numbers
function primeFactors(n){
  let factors = {};
  let num = n;
  while (num % 2 === 0) {
    factors[2] = (factors[2] || 0) + 1;
    num /= 2;
  }
  for (let i = 3; i <= Math.sqrt(num); i += 2) {
    while (num % i === 0) {
      factors[i] = (factors[i] || 0) + 1;
      num /= i;
    }
  }
  if (num > 2) {
    factors[num] = (factors[num] || 0) + 1;
  }
  let result = '';
  for (let prime in factors) {
    if (factors[prime] > 1) {
      result += `(${prime}**${factors[prime]})`;
    }
    else {
      result += `(${prime})`;
    }
  }
  return result;
}

// 6.WeIrD StRiNg CaSe
function toWeirdCase(string){
 return string
    .split(' ')
    .map(word =>
      word
        .split('')
        .map((ch, i) => (i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase()))
        .join('')
    )
    .join(' ');
}

// 7.Mexican Wave
function wave(str){
  let res = [];
  for(let i = 0; i < str.length; i++){
    if(str[i] === ' '){
      continue;
    }
    let wave = str.slice(0, i) + str[i].toUpperCase() + str.slice(i + 1);
    res.push(wave);
  }
  return res;
}

// 8.Write Number in Expanded Form
function expandedForm(num) {
  let res = [];
  let mult = 1;
  while (num > 0) {
    const digit = num % 10;
    if (digit !== 0) {
      res.unshift(digit * mult);
    }
    num = Math.floor(num / 10);
    mult *= 10;
  }
  return res.join(' + ');
}

// 9.Split Strings
function solution(str){
   if(str.length % 2 !== 0){
     str += '_';
   }
  let res = [];
  for(let i = 0; i <str.length; i += 2){
    res.push(str[i] + str[i + 1]);
  }
  return res;
}

// 10.Lottery Ticket
function bingo(ticket, win){
  let count = 0;
  for(let i = 0; i < ticket.length; i++){
    let [str, num] = ticket[i];
    for(let j = 0; j < str.length; j++){
      if(str.charCodeAt(j) === num){
        count++;
        break;
      }
    }
  }
  return count >= win ? "Winner!" : "Loser!";
}

// 11.Extract the domain name from a URL
function domainName(url){
  return url
  .replace('http://', '')
  .replace('https://', '')
  .replace('www.', '')
  .split('.')[0];
}

// 12.Find the Nth longest string in an Array
function longest(arr, n) {
  return arr
  .slice()
  .sort((a, b) => b.length - a.length || arr.indexOf(a) - arr.indexOf(b))
  [n - 1];
}

// 13.Convert A Hex String To RGB
function hexStringToRGB(hexString) {
  const hex = hexString.slice(1);
  return {
    r: parseInt(hex.slice(0, 2), 16),
    g: parseInt(hex.slice(2, 4), 16),
    b: parseInt(hex.slice(4, 6), 16)
  };
}

// 14.Circularly Sorted Array
function isCircleSorted( arr ){
  let count = 0;
  const n = arr.length;
  for (let i = 0; i < n; i++) {
    if (arr[i] > arr[(i + 1) % n]) {
      count++;
    }
    if (count > 1) {
      return false;
    }
  }
  return true;
}
