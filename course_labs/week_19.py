def invalid_citations(citations,known): return [x for x in citations if x not in known]

def evidence_coverage(claim_sources,known):
    return 1.0 if not claim_sources else sum(bool(set(ids)&known) for ids in claim_sources)/len(claim_sources)
