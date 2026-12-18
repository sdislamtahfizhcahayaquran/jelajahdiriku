/** Run once in the Apps Script project bound to the school's spreadsheet. */
function setup_(){
  const book=SpreadsheetApp.getActiveSpreadsheet()
  if(!book || !['Siswa','Respons','Pertanyaan'].every(n=>book.getSheetByName(n))) throw Error('Buka Apps Script melalui spreadsheet Jelajah Diriku.')
  PropertiesService.getScriptProperties().setProperty('SHEET_ID',book.getId())
}
function db_(){
  return SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SHEET_ID'))
}
function doGet(){
  return HtmlService.createHtmlOutputFromFile('Index').setTitle('Jelajah Diriku • SDCQ')
    .addMetaTag('viewport','width=device-width, initial-scale=1')
}
function namesForClass(room){
  if(!/^(?:[1-5][AB]|6) Ban(in|at)$/.test(room)) throw Error('Kelas tidak valid')
  return db_().getSheetByName('Siswa').getDataRange().getDisplayValues()
    .filter(row=>row[0]===room && row[1]).map(row=>row[1])
}
function submitSession(id,room,name,answers){
  const labels=['Tidak pernah','Kadang-kadang','Sering','Selalu','Belum mengalami']
  if(!/^[a-f0-9-]{36}$/.test(id)||!Array.isArray(answers)||answers.length!==30||
      !answers.every(n=>Number.isInteger(n)&&n>=0&&n<=4)||
      !namesForClass(room).includes(name)||/^[=+@-]/.test(name)) throw Error('Periksa data sesi')
  const lock=LockService.getScriptLock()
  lock.waitLock(25000)
  try{
    const sheet=db_().getSheetByName('Respons')
    if(!sheet.getRange('A:A').createTextFinder(id).matchEntireCell(true).findNext()){
      sheet.appendRow([id,Utilities.formatDate(new Date(),'Asia/Jakarta','yyyy-MM-dd HH:mm:ss'),room,name,...answers.map(n=>labels[n])])
      SpreadsheetApp.flush()
    }
    return id
  }finally{lock.releaseLock()}
}
