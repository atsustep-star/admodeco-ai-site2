import docx
import pandas as pd
import os

files = [
    '研修サービス＃１.docx',
    '研修サービス＃２.docx',
    '研修サービス＃３.docx',
    '研修サービス＃４.docx',
    'サービス導入のメリット.docx',
    '受講者の声.xlsx',
    'FAQよくある質問.xlsx'
]

with open('extracted_all.txt', 'w', encoding='utf-8') as out:
    for f in files:
        if not os.path.exists(f):
            out.write(f"--- {f} (NOT FOUND) ---\n")
            continue
        out.write(f"--- {f} ---\n")
        if f.endswith('.docx'):
            doc = docx.Document(f)
            text = '\n'.join([p.text for p in doc.paragraphs])
            out.write(text + "\n")
        elif f.endswith('.xlsx'):
            df = pd.read_excel(f)
            out.write(df.to_string() + "\n")
        out.write("\n")
