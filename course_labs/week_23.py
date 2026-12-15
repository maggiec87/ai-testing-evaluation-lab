def compare_runs(baseline,candidate,tolerance=0):
    if not baseline or set(baseline)!=set(candidate) or tolerance<0: raise ValueError('incompatible runs')
    delta={k:candidate[k]-baseline[k] for k in baseline}
    return {'deltas':delta,'regressions':sorted(k for k,v in delta.items() if v < -tolerance)}
