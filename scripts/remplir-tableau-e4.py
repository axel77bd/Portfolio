# Remplit le tableau de synthèse E4 à partir de src/data/tableauE4.json
# (les mêmes données que l'aperçu affiché sur la page Compétences).
#
# Usage : python scripts/remplir-tableau-e4.py <modèle vierge .xlsx> <fichier de sortie .xlsx>
import json
import sys
from pathlib import Path

import openpyxl
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.cell.rich_text import CellRichText, TextBlock
from openpyxl.cell.text import InlineFont

COLONNES = {
    'patrimoine': 'C', 'incidents': 'D', 'presence': 'E',
    'projet': 'F', 'service': 'G', 'developpement-pro': 'H',
}
# Première ligne libre de chaque partie du modèle
DEBUT_SECTION = [9, 20, 28]

modele, sortie = sys.argv[1], sys.argv[2]
data = json.loads((Path(__file__).parent.parent / 'src/data/tableauE4.json').read_text(encoding='utf-8'))

wb = openpyxl.load_workbook(modele)
ws = wb.active

ws['A3'] = f"NOM et prénom : {data['candidat']}"
ws['A4'] = f"Centre de formation : {data['centre']}"
ws['H4' if data['option'] == 'SLAM' else 'G4'] = f"☒ {data['option']}"
if data['portfolio']:
    ws['A5'] = f"Adresse URL du portfolio : {data['portfolio']}"

jaune = PatternFill('solid', fgColor='FFFF00')
fin = Side(style='thin')

for debut, section in zip(DEBUT_SECTION, data['sections']):
    for i, ligne in enumerate(section['lignes']):
        r = debut + i
        cellule = ws[f'A{r}']
        cellule.value = CellRichText(
            TextBlock(InlineFont(rFont='Arial', sz=10, b=True), ligne['intitule']),
            TextBlock(InlineFont(rFont='Arial', sz=9), f" : {ligne['detail']}"),
        )
        cellule.alignment = Alignment(vertical='center', wrap_text=True)

        ws[f'B{r}'] = ligne['periode'] or None
        ws[f'B{r}'].font = Font(name='Arial', size=8)
        ws[f'B{r}'].alignment = Alignment(horizontal='center', vertical='center', wrap_text=True)

        # Compétence mobilisée : case jaune barrée d'une croix
        for comp in ligne['competences']:
            c = ws[f'{COLONNES[comp]}{r}']
            c.fill = jaune
            c.border = Border(left=fin, right=fin, top=fin, bottom=fin,
                              diagonal=fin, diagonalUp=True, diagonalDown=True)
        ws.row_dimensions[r].height = 52

wb.save(sortie)
print('Tableau enregistré :', sortie)
