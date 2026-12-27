"""Fit the small offline classroom encoder. No network or personal data."""
import json
from hashlib import sha256
from pathlib import Path
import sklearn
from sklearn.decomposition import TruncatedSVD
from sklearn.feature_extraction.text import CountVectorizer

training = [
    'puppy dog pet canine', 'labrador dog pet indie', 'puppy canine ball fetch',
    'dog labrador canine fetch ball', 'indie puppy pet tennis',
    'football goal match soccer', 'striker football team goal', 'soccer player team match',
    'football kick ball score', 'goal football match score',
    'rocket space moon orbit', 'lunar moon spacecraft space', 'probe planet orbit spacecraft',
    'rocket flight space launch', 'moon probe lunar launch',
    'python code program software', 'programming python list code', 'script programming software code',
    'robot robotics machine motor', 'robotics sensor robot arm', 'machine motor sensor arm',
    'engineer robot code python', 'engineering program robot software'
]


def train():
    tokenizer=CountVectorizer(tokenizer=str.split, token_pattern=None, lowercase=False)
    counts=tokenizer.fit_transform(training)
    model=TruncatedSVD(n_components=5,random_state=9).fit(counts)
    return tokenizer,model


if __name__=='__main__':
    tokenizer,model=train()
    data=dict(training=training,version=sklearn.__version__,
              terms=tokenizer.get_feature_names_out().tolist(),weights=model.components_.T.tolist())
    revision=sha256(json.dumps(data).encode()).hexdigest()[:16]
    data['id']='academy-lsa-'+revision
    Path('model.mjs').write_text('export default '+json.dumps(data)+'\n')
