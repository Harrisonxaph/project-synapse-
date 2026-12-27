"""Regenerate the fixed classroom matrix with scikit-learn 1.8."""
import json
import math
from pathlib import Path


def weight(words, term, n, df):
    tf = words.count(term)
    ratio = (1 + n) / (1 + df)
    inverse = math.log(ratio) + 1
    return tf * inverse


def reference(docs):
    import sklearn
    from sklearn.feature_extraction.text import TfidfVectorizer
    vectorizer = TfidfVectorizer(tokenizer=str.split, token_pattern=None,
                                 lowercase=False, norm=None, smooth_idf=True)
    matrix = vectorizer.fit_transform(docs).toarray().tolist()
    return dict(version=sklearn.__version__, docs=docs,
                terms=vectorizer.get_feature_names_out().tolist(), matrix=matrix)


if __name__ == '__main__':
    data = reference(['moon moon rock', 'moon dust', 'red dust'])
    Path('recorded.mjs').write_text('export default '+json.dumps(data)+'\n')
