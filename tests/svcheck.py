import pyslang
from pyslang import ast, syntax
tree = syntax.SyntaxTree.fromFile("tmp/solutions.sv")
comp = ast.Compilation()
comp.addSyntaxTree(tree)
diags = comp.getAllDiagnostics()
print(pyslang.DiagnosticEngine.reportAll(tree.sourceManager, diags))
print("SV syntax and elaboration diagnostics", len(diags))
assert not any(d.isError() for d in diags)
