from offline import Origin
import sys
import shutil
from playwright.sync_api import sync_playwright,expect

with sync_playwright() as pw:
    engine='webkit' if 'webkit' in sys.argv else 'chromium'
    if engine=='webkit':sys.argv.remove('webkit')
    browser=getattr(pw,engine).launch(executable_path=shutil.which(engine))
    page=browser.new_context(reduced_motion='reduce').new_page()
    page.set_default_timeout(3000)
    errors=[]
    page.on('pageerror',lambda error:errors.append(str(error)))
    origin=Origin(engine)
    page.goto(origin.url)
    loc=page.locator
    expect(loc('#runtime')).to_contain_text('ready')
    page.reload()
    origin.disconnect(page)

    def inspect_lab(name, check):
        if sys.argv[1:] and name not in sys.argv[1:]: return
        for width in [375,390,430,768,820,1024,1440]:
            page.set_viewport_size(dict(width=width,height=900))
            page.goto(origin.url+name+'.html')
            check()
            assert page.evaluate('document.body.scrollWidth<=innerWidth')
            if width in [390,1440] and engine=='chromium':
                page.screenshot(path=f'evidence/{name}{width}.jpg',full_page=True)
            assert not errors,errors

    def normal():
        expect(loc('.hit')).to_have_count(1)
        loc('#pin').click()
        loc('#mode').select_option('casefold')
        expect(loc('.hit')).to_have_count(2)
        expect(loc('#delta')).to_contain_text('Added notes 1')
        loc('#source').select_option(index=1)
        loc('#advance').click()
        expect(loc('#values')).to_contain_text('strasse')
        loc('#q').fill('art')
        expect(loc('.hit')).to_have_count(1)
        loc('#word').check()
        expect(loc('.hit')).to_have_count(0)
        loc('#q').fill('robot')
        loc('#punct').check()
        expect(loc('.hit')).to_have_count(2)
        loc('#q').fill('-')
        expect(loc('.hit')).to_have_count(0)
        loc('#reset').click()
        loc('#mode').select_option('casefold')
        loc('#source').select_option(index=1)
        loc('#advance').click()

    inspect_lab('normal',normal)

    def ranking():
        expect(loc('#ranked p').first).to_contain_text('Note 2 · 2 hits')
        expect(loc('#ranked p').nth(1)).to_contain_text('Note 1')
        loc('#term').fill('dog')
        expect(loc('#ranked p').first).to_contain_text('Note 1')
        loc('#term').fill('dog cat')
        expect(loc('#ranked')).to_be_empty()
        loc('#baseline').click()
        loc('#pick').select_option(index=1)
        for _ in range(6):
            loc('#advance').click()
        expect(loc('#values')).to_contain_text('"robot":2')
        expect(loc('#frames button[aria-current=true]')).to_contain_text('counts[word]')
        loc('#again').click()
        for index,line in enumerate([1,6,2,3,4,3,4,3,4,5,6]):
            if index: loc('#advance').click()
            expect(loc('#frames button').nth(line-1)).to_have_attribute('aria-current','true')

    inspect_lab('ranking',ranking)

    page.on('dialog',lambda d:d.accept())
    def library():
        loc('#title').fill('Rocket')
        loc('#text').fill('Moon dust')
        loc('#add').click()
        expect(loc('#body')).to_have_text('Moon dust')
        meta=loc('#metadata').text_content()
        page.reload()
        expect(loc('#metadata')).to_have_text(meta)
        for filename,data,count in [
          ('a.txt',b'<script>alert(1)</script>',2),
          ('a.csv',b'title,text\nx,"hello, there"',3),
          ('a.json',b'[{"title":"n","text":"evidence"}]',4)]:
            loc('#file').set_input_files(dict(name=filename,mimeType='text/plain',buffer=data))
            expect(loc('#select option')).to_have_count(count)
        loc('#file').set_input_files(dict(name='invalid.csv',mimeType='text/plain',buffer=b'title,text\nx,y\nz'))
        expect(loc('#notice')).to_contain_text('failed')
        expect(loc('#select option')).to_have_count(4)
        loc('#find').fill('script')
        expect(loc('#body')).to_have_text('<script>alert(1)</script>')
        loc('#remove').click()
        expect(loc('#select option')).to_have_count(3)
        with page.expect_download() as download:
            loc('#backup').click()
        loc('#erase').click()
        expect(loc('#select option')).to_have_count(0)
        loc('#restore').set_input_files(download.value.path())
        expect(loc('#metadata')).to_have_text(meta)
        loc('#erase').click()
        expect(loc('#select option')).to_have_count(0)
        page.get_by_text('Examples and Python walkthrough').click()
        loc('#advance').click()

    inspect_lab('library',library)

    def chunks():
        expect(loc('#stats')).to_contain_text('every chunk misses')
        loc('#overlap').fill('1')
        expect(loc('#stats')).to_contain_text('Found in 1')
        loc('#nextChunk').click()
        expect(loc('#original mark')).to_contain_text('ion engine')
        loc('#overlap').fill('4')
        expect(loc('#chunk')).to_be_empty()
        loc('#reset').click()
        loc('#unit').select_option('paragraph')
        loc('#size').fill('1')
        expect(loc('#stats')).to_contain_text('2 chunks')
        loc('#unit').select_option('sentence')
        expect(loc('#stats')).to_contain_text('4 chunks')
        loc('#reset').click()
        loc('#overlap').fill('1')
        loc('#nextChunk').click()

    inspect_lab('chunks',chunks)

    def tfidf():
        expect(loc('#calc')).to_contain_text('2.57536')
        loc('#term').select_option('rock')
        expect(loc('#calc')).to_contain_text('1.69315')
        loc('#d1').fill('rock')
        loc('#d2').fill('rock')
        expect(loc('#calc')).to_contain_text('DF = 3')
        expect(loc('#calc')).to_contain_text('ln(ratio) = 0')
        for i in range(3):
            loc('#d'+str(i)).fill('')
        expect(loc('#calc')).to_contain_text('No vocabulary')
        loc('#reset').click()

    inspect_lab('tfidf',tfidf)

    def bm25():
        expect(loc('#lists ol').first.locator('li').first).to_contain_text('Report 1')
        expect(loc('#lists ol').last.locator('li').first).to_contain_text('Report 2')
        loc('#k').fill('0')
        expect(loc('#math')).to_contain_text('goal → 0.69315')
        loc('#docs').fill('')
        expect(loc('#math')).to_contain_text('Add query')
        loc('#reset').click()
        loc('#advance').click()

    inspect_lab('bm25',bm25)

    def vectors():
        expect(loc('#results li').first).to_contain_text('[6,8]')
        loc('#metric').select_option('distance')
        expect(loc('#results li').first).to_contain_text('[3,3]')
        loc('#k').select_option('1')
        expect(loc('.hit')).to_have_count(1)
        loc('#x').fill('0')
        loc('#y').fill('0')
        loc('#metric').select_option('cosine')
        expect(loc('#results')).to_contain_text('No direction')
        loc('#x').fill('3')
        loc('#y').fill('4')
        loc('#candidate').select_option(index=1)

    inspect_lab('vectors',vectors)

    def embeddings():
        expect(loc('#keyword')).to_contain_text('No literal')
        expect(loc('#results li').first).to_contain_text('Note 1')
        loc('#query').fill('xyzzy')
        expect(loc('#results')).to_contain_text('No comparison')
        loc('#query').fill('lunar')
        expect(loc('#results li').first).to_contain_text('Note 2')
        loc('#reset').click()
        loc('#advance').click()

    inspect_lab('embeddings',embeddings)

    def database():
        page.goto(origin.url+'library.html')
        loc('#title').fill('Space')
        loc('#text').fill('moon')
        loc('#add').click()
        expect(loc('#body')).to_have_text('moon')
        page.goto(origin.url+'database.html')
        expect(loc('#build')).to_be_enabled()
        page.evaluate("document.querySelector('#build').click();document.querySelector('#cancel').click()")
        expect(loc('#notice')).to_contain_text('Cancelled')
        loc('#build').click()
        expect(loc('#notice')).to_contain_text('saved')
        page.reload()
        expect(loc('#notice')).to_contain_text('Loaded')
        loc('#format').select_option('csv')
        expect(loc('#results')).to_be_empty()
        loc('#format').select_option('all')
        loc('#query').fill('moon')
        expect(loc('#results')).to_contain_text('1.00000')
        other=page.context.new_page()
        other.goto(origin.url+'library.html')
        other.on('dialog',lambda d:d.accept())
        other.locator('#remove').click()
        expect(loc('#storage')).to_contain_text('0 sources')
        expect(loc('#results')).to_be_empty()
        other.close()

    inspect_lab('database',database)

    def pipeline():
        loc('#docs').fill('Indie lives in Leeds\nIndie lives in York')
        loc('#q').fill('Indie lives')
        expect(loc('#sources')).to_contain_text('Leeds')
        expect(loc('#sources')).to_contain_text('York')
        expect(loc('#send')).to_be_disabled()
        loc('#q').fill('')
        expect(loc('#sources')).to_be_empty()
        expect(loc('#reply')).to_be_empty()
        loc('#reset').click()
        loc('#budget').fill('0')
        expect(loc('#usage')).to_contain_text('budget exhausted')
        loc('#budget').fill('1')
        loc('#reverse').check()
        expect(loc('#usage')).to_contain_text('truncated')
        loc('#reset').click()
        loc("#pair-player-advance").click()
        expect(loc("#pair-player-values")).to_contain_text("Step 2")
        expect(loc("#values")).to_contain_text("Step 1")
        loc('#docs').fill('ball puppy\npuppy ball')
        loc('#window').select_option('1')
        expect(loc('#omitted')).to_contain_text('P2')
        loc('#window').select_option('2')
        expect(loc('#moves')).to_contain_text('P2 · 2 → 1')
        loc('#rerank').uncheck()
        expect(loc('#moves')).to_contain_text('P1 · 1 → 1')
        loc('#reset').click()
        loc('#alpha').fill('1')
        expect(loc('#ranking p').first).to_contain_text('P3')
        loc('#method').select_option('rrf')
        expect(loc('#alpha')).to_be_disabled()
        loc('#q').fill('zzzz')
        expect(loc('#ranking .hit')).to_have_count(0)
        loc('#reset').click()
        expect(loc('#ranking .hit')).not_to_have_count(0)

    inspect_lab('pipeline',pipeline)

    def evaluation():
        loc('#method').select_option('1')
        loc('#k').select_option('1')
        expect(loc('#detail')).to_contain_text('Returned · 2')
        loc('#hold').click()
        expect(loc('#method')).to_be_disabled()
        expect(loc('#split')).to_contain_text('Held-out')
        expect(loc('#question option')).to_have_count(3)
        page.reload()

    inspect_lab('evaluation',evaluation)

    def research():
        page.goto(origin.url+'library.html')
        loc('#title').fill('Rocket')
        loc('#text').fill('moon dust')
        loc('#add').click()
        expect(loc('#body')).to_have_text('moon dust')
        page.goto(origin.url+'research.html')
        expect(loc('#notice')).to_contain_text('1 library')
        loc('#choices').locator('..').locator('summary').click()
        loc('#name').fill('Space')
        loc('#save').click()
        expect(loc('#collection option')).to_have_count(3)
        loc('#q').fill('moon')
        loc('#run').click()
        expect(loc('#sources')).to_contain_text('moon dust')
        expect(loc('#past button')).to_have_count(1)
        with page.expect_download() as download:
            loc('#download').click()
        import json
        assert json.loads(download.value.path().read_text())['report']['results'][0]['text']=='moon dust'
        page.reload()
        expect(loc('#past button')).to_have_count(1)
        loc('#past').locator('..').locator('summary').click()
        loc('#past button').click()
        expect(loc('#q')).to_have_value('moon')
        loc('#run').click()
        expect(loc('#results')).to_contain_text('Rocket')
        other=page.context.new_page()
        other.goto(origin.url+'library.html')
        other.on('dialog',lambda d:d.accept())
        other.locator('#remove').click()
        expect(loc('#results')).to_be_empty()
        expect(loc('#past button')).to_have_count(0)
        other.close()

    inspect_lab('research',research)

    def capstone():
        import subprocess
        page.goto(origin.url+'library.html')
        for title,text in [('Dog','indie labrador'),('Space','moon orbit')]:
            loc('#title').fill(title)
            loc('#text').fill(text)
            loc('#add').click()
            expect(loc('#text')).to_have_value('')
        page.goto(origin.url+'capstone.html')
        expect(loc('#choose select')).to_have_count(2)
        loc('#choose select').first.select_option(index=2)
        loc('#choose select').last.select_option(index=1)
        loc('#q').fill('puppy')
        loc('#k').fill('1')
        loc('#compare').click()
        expect(loc('#notice')).to_contain_text('1.0000')
        expect(loc('#after')).to_contain_text('indie labrador')
        for name in ['design','preparation','diagnosis','support','python','transfer']:
            loc('#'+name).fill('Test fixture for '+name)
        with page.expect_download() as download:
            loc('#export').click()
        subprocess.run(['node','reproduce.mjs',download.value.path()],check=True)
        page.reload()
        expect(loc('#q')).to_have_value('puppy')
        loc('#compare').click()
        expect(loc('#export')).to_be_enabled()
        other=page.context.new_page()
        other.on('dialog',lambda d:d.accept())
        other.goto(origin.url+'library.html')
        expect(other.locator('#select option')).to_have_count(2)
        other.locator('#erase').click()
        expect(loc('#after')).to_be_empty()
        expect(loc('#q')).to_have_value('')
        other.close()

    inspect_lab('capstone',capstone)
