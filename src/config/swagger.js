import swaggerUi from 'swagger-ui-express'
import {readFile} from 'fs/promises'
import {parse} from 'yaml';
const filePath=new URL("../../dist/openapi.yaml",import.meta.url)
const yamlContent=await readFile(filePath,"utf-8");
const swaggerDocument=parse(yamlContent)
export {swaggerDocument,swaggerUi};