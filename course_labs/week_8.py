def missing_bug_fields(report):
    return [k for k in ('title','environment','steps','expected','actual') if not str(report.get(k,'')).strip()]

def priority(severity,impact):
    if severity not in {'critical','major','minor'} or impact not in {'high','medium','low'}: raise ValueError('invalid value')
    return 'P1' if severity=='critical' or (severity=='major' and impact=='high') else 'P2' if severity=='major' or impact=='high' else 'P3'
