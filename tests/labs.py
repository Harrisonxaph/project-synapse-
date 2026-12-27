import shutil
from playwright.sync_api import sync_playwright,expect

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
    page=browser.new_page(reduced_motion='reduce')
    page.set_default_timeout(3000)
    errors=[]
    page.on('pageerror',lambda error:errors.append(str(error)))
    page.goto('http://127.0.0.1:8050/')
    loc=page.locator
    expect(loc('#runtime')).to_contain_text('ready')
    page.reload()
    page.context.set_offline(True)

    def inspect_lab(name, check):
        for width in [375,390,430,768,820,1024,1440]:
            page.set_viewport_size(dict(width=width,height=900))
            page.goto('http://127.0.0.1:8050/'+name+'.html')
            check()
            assert page.evaluate('document.body.scrollWidth<=innerWidth')
            if width in [390,1440]:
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
