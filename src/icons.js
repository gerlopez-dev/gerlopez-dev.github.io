// Íconos de tecnologías (Devicon, licencia MIT). Clave = texto exacto de la etiqueta en src/content/es.js o en.js.
// Las etiquetas sin ícono se muestran solo con texto.
import python from 'devicon/icons/python/python-original.svg'
import fastapi from 'devicon/icons/fastapi/fastapi-original.svg'
import java from 'devicon/icons/java/java-original.svg'
import visualbasic from 'devicon/icons/visualbasic/visualbasic-original.svg'
import javascript from 'devicon/icons/javascript/javascript-original.svg'
import html5 from 'devicon/icons/html5/html5-original.svg'
import css3 from 'devicon/icons/css3/css3-original.svg'
import angular from 'devicon/icons/angular/angular-original.svg'
import mysql from 'devicon/icons/mysql/mysql-original.svg'
import sqlserver from 'devicon/icons/microsoftsqlserver/microsoftsqlserver-original.svg'
import aws from 'devicon/icons/amazonwebservices/amazonwebservices-original.svg'
import azure from 'devicon/icons/azure/azure-original.svg'
import linux from 'devicon/icons/linux/linux-plain.svg'
import git from 'devicon/icons/git/git-original.svg'
import github from 'devicon/icons/github/github-original.svg'
import vscode from 'devicon/icons/vscode/vscode-original.svg'
import visualstudio from 'devicon/icons/visualstudio/visualstudio-original.svg'
import jupyter from 'devicon/icons/jupyter/jupyter-original.svg'
import anaconda from 'devicon/icons/anaconda/anaconda-original.svg'
import netbeans from 'devicon/icons/netbeans/netbeans-original.svg'
import jira from 'devicon/icons/jira/jira-original.svg'
import kotlin from 'devicon/icons/kotlin/kotlin-original.svg'
import powershell from 'devicon/icons/powershell/powershell-original.svg'
import react from 'devicon/icons/react/react-original.svg'
import n8n from 'devicon/icons/n8n/n8n-original.svg'
import swift from 'devicon/icons/swift/swift-original.svg'

// Íconos oscuros que necesitan aclararse en modo oscuro.
export const darkIcons = new Set([github, aws, mysql, sqlserver, linux])

export const techIcons = {
  Python: python,
  FastAPI: fastapi,
  'Java EE': java,
  'Java EE (JSP/JSF)': java,
  'Visual Basic': visualbasic,
  JavaScript: javascript,
  HTML5: html5,
  CSS3: css3,
  Angular: angular,
  MySQL: mysql,
  'MySQL Workbench': mysql,
  'SQL Server': sqlserver,
  'SQL Server Management Studio': sqlserver,
  'AWS (Lambda, API Gateway, S3, RDS) - académico': aws,
  'AWS (Lambda, API Gateway, S3, RDS) - academic': aws,
  'Git & GitHub': github,
  'Azure / Entra ID': azure,
  Linux: linux,
  Git: git,
  'Git y GitHub': github,
  'VS Code': vscode,
  'Visual Studio': visualstudio,
  Jupyter: jupyter,
  Anaconda: anaconda,
  NetBeans: netbeans,
  Jira: jira,
  'Kotlin (Android)': kotlin,
  PowerShell: powershell,
  React: react,
  n8n: n8n,
  'Swift / SwiftUI (conocimientos)': swift,
  'Swift / SwiftUI (knowledge)': swift,
}
