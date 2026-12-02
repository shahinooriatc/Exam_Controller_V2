/* Subject setup — edit here if a name or code changes. */
window.SUBJ={
 compulsory:{
  '11':[['21811','বাংলা-১','Bangla-I'],['21812','ইংরেজি-১','English-I'],['21813','কম্পিউটার অফিস অ্যাপ্লিকেশন-১','Computer Office Application-I'],['21814','ব্যবসায় গণিত ও পরিসংখ্যান','Business Mathematics and Statistics'],['21815','হিসাববিজ্ঞান নীতি ও প্রয়োগ-১','Principles and Practices of Accounting-I'],['21816','অর্থনীতি ও বাণিজ্যিক ভূগোল','Economics and Commercial Geography'],['21817','ব্যবসায় সংগঠন ও ব্যবস্থাপনা-১','Business Organization and Management-I'],['21818','মার্কেটিং নীতি ও প্রয়োগ-১','Principles and Practices of Marketing-I']],
  '12':[['21821','বাংলা-২','Bangla-II'],['21822','ইংরেজি-২','English-II'],['21823','কম্পিউটার অফিস অ্যাপ্লিকেশন-২','Computer Office Application-II'],['21824','বিজনেস ইংলিশ অ্যান্ড কমিউনিকেশন','Business English and Communication'],['21825','হিসাববিজ্ঞান নীতি ও প্রয়োগ-২','Principles and Practices of Accounting-II'],['21826','অফিস ম্যানেজমেন্ট','Office Management'],['21827','ব্যবসায় সংগঠন ও ব্যবস্থাপনা-২','Business Organization and Management-II'],['21828','মার্কেটিং নীতি ও প্রয়োগ-২','Principles and Practices of Marketing-II']]
 },
 trade:{
  cas:{'11':['23118','কম্পিউটারাইজড অ্যাকাউন্টিং সিস্টেম-১','Computerized Accounting System-I'],'12':['23128','কম্পিউটারাইজড অ্যাকাউন্টিং সিস্টেম-২','Computerized Accounting System-II']},
  fin:{'11':['23218','ফিন্যান্সিয়াল কাস্টমার সার্ভিসেস-১','Financial Customer Services-I'],'12':['23228','ফিন্যান্সিয়াল কাস্টমার সার্ভিসেস-২','Financial Customer Services-II']},
  dtb:{'11':['23318','ডিজিটাল টেকনোলজি ইন বিজনেস-১','Digital Technology in Business-I'],'12':['23328','ডিজিটাল টেকনোলজি ইন বিজনেস-২','Digital Technology in Business-II']}
 },
 /* trade -> [elective, optional] */
 rule:{cas:['cas','dtb'],fin:['fin','dtb'],dtb:['dtb','fin']},
 tradeKey(t){t=(t||'').toLowerCase();const mc=/^\s*(31|32|33)\b/.exec(t);if(mc)return{'31':'cas','32':'fin','33':'dtb'}[mc[1]];if(/digital|ডিজিটাল/.test(t))return'dtb';if(/comput|কম্পিউটারাইজড/.test(t))return'cas';if(/financ|ফিন্যান্স|ফিনান্স/.test(t))return'fin';return''},
 tradeCode:{cas:'31',fin:'32',dtb:'33'},
 /* OFFICIAL TRADE NAMES (fixed by user, do not change): */
 tradeLabel:{cas:['কম্পিউটারাইজড অ্যাকাউন্টিং সিস্টেম','Computerized Accounting Systems'],fin:['ফিন্যান্সিয়াল প্র্যাকটিসেস','Financial Practices'],dtb:['ডিজিটাল টেকনোলজি ইন বিজনেস','Digital Technology in Business']},
 list(cls,trade){
  const k=this.tradeKey(trade),c=String(cls)==='12'?'12':'11';
  const out=this.compulsory[c].map(s=>({code:s[0],bn:s[1],en:s[2],kind:''}));
  if(k){const[el,op]=this.rule[k];[[el,'Elective'],[op,'Optional']].forEach(([t,kind])=>{const s=this.trade[t][c];out.push({code:s[0],bn:s[1],en:s[2],kind})})}
  return out;
 }
};
