import xlsx from 'xlsx'

export class ExcelUtils
{
    //filepath
    //sheetName

    static getExcelData(filepath:string, sheetName:string)
    {
        try{
        const wb=xlsx.readFile(filepath)
        const sheet=wb.Sheets[sheetName]
        const data=xlsx.utils.sheet_to_json(sheet)
        return data
    }
    catch(error){
console.log(error);
    }

    }
    }