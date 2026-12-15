from .week_19 import invalid_citations,evidence_coverage
def test_citation(): assert invalid_citations(['d1','d9'],{'d1'})==['d9']
def test_coverage(): assert evidence_coverage([['d1'],['d2'],[]],{'d1','d2'})==2/3
def test_empty(): assert evidence_coverage([],set())==1
